"""Yayındaki APK'yı emülatöre kurar, bir insanın yapacağı gibi gezer ve ekranları kaydeder."""
import os, re, subprocess, sys, time
import xml.etree.ElementTree as ET

apk, out = sys.argv[1:3]
os.makedirs(out, exist_ok=True)
APP = 'net.atom.dpibypass'


def adb(*args, check=True, binary=False):
    done = subprocess.run(['adb', *args], capture_output=True)
    if check and done.returncode:
        print('adb', args, done.stderr.decode(errors='replace'))
    return done.stdout if binary else done.stdout.decode(errors='replace')


def sh(command):
    return adb('shell', command)


def nodes():
    for _ in range(4):
        sh('uiautomator dump /sdcard/ui.xml')
        text = sh('cat /sdcard/ui.xml')
        if '<hierarchy' in text:
            return list(ET.fromstring(text[text.index('<?xml') if '<?xml' in text else 0:].strip()).iter('node'))
        time.sleep(1)
    return []


def words(items):
    return [w for n in items for w in (n.get('text'), n.get('content-desc')) if w]


def find(*wanted, exact=False):
    for n in nodes():
        for w in (n.get('text') or '', n.get('content-desc') or ''):
            if any((w == x) if exact else (x.lower() in w.lower()) for x in wanted):
                return n


def tap(*wanted, exact=False, wait=1.5, tries=3):
    for _ in range(tries):
        n = find(*wanted, exact=exact)
        if n is not None:
            x1, y1, x2, y2 = map(int, re.findall(r'\d+', n.get('bounds')))
            sh(f'input tap {(x1 + x2) // 2} {(y1 + y2) // 2}')
            time.sleep(wait)
            return True
        time.sleep(1)
    print('bulunamadı:', wanted, words(nodes())[:40])
    return False


def shot(name):
    data = adb('exec-out', 'screencap', '-p', binary=True)
    open(f'{out}/{name}.png', 'wb').write(data)
    print(name, len(data), words(nodes())[:60])


print(adb('root')); time.sleep(3); adb('wait-for-device')
sh('setprop persist.sys.locale tr-TR; setprop ctl.restart zygote')
time.sleep(8)
adb('wait-for-device')
for _ in range(90):
    if sh('getprop sys.boot_completed').strip() == '1' and 'mCurrentFocus' in sh('dumpsys window | grep mCurrentFocus'):
        break
    time.sleep(2)
time.sleep(10)
print('dil', sh('getprop persist.sys.locale'))
sh('settings put global window_animation_scale 1; settings put system screen_off_timeout 1800000')
sh('cmd overlay enable-exclusive --category com.android.internal.systemui.navbar.gestural')
# Durum çubuğu: sabit saat, dolu pil, bildirim yok.
sh('settings put global sysui_demo_allowed 1')
for command in ('enter', 'clock -e hhmm 1200', 'battery -e level 100 -e plugged false', 'network -e wifi show -e level 4 -e fully true',
                'network -e mobile hide', 'notifications -e visible false'):
    sh(f'am broadcast -a com.android.systemui.demo -e command {command}')

sh('cmd uimode night no')

# Kurulum: Chrome ile indir, açılan her ekranı kaydet, bir insanın basacağı düğmeye bas.
URL = os.environ['APK_URL']
sh("echo 'chrome --disable-fre --no-first-run --no-default-browser-check' > /data/local/tmp/chrome-command-line; chmod 644 /data/local/tmp/chrome-command-line")
sh('am set-debug-app --persistent com.android.chrome')
sh(f"am start -a android.intent.action.VIEW -d '{URL}' -p com.android.chrome")
time.sleep(8)
order = ['Kabul et ve devam et', 'Hesap olmadan kullan', 'Hayır, teşekkürler', 'Yine de indir', 'İndir', 'Dosyayı aç', 'Aç',
         'Bu kaynaktan izin ver', 'Ayarlar', 'Yükle', 'Yine de yükle', 'İzin ver', 'Tamam', 'Anladım']
seen, allowed = {}, False
for step in range(40):
    now = words(nodes())
    if any('Kuruluma başla' in w for w in now):
        break
    key = '|'.join(now)
    if key not in seen:
        shot(f'kur-{step:02d}')
    seen[key] = seen.get(key, 0) + 1
    label = next((l for l in order if l in now and not (l == 'Ayarlar' and allowed)), None)
    if label == 'Bu kaynaktan izin ver':
        tap(label, exact=True, wait=1.5, tries=1)
        allowed = True
        shot('kur-izin-acik')
        sh('input keyevent BACK')
    elif label:
        print('bas:', label)
        tap(label, exact=True, wait=1.5, tries=1)
    if seen[key] > 6 and not label:
        break
    time.sleep(1.5)
if APP not in sh('pm list packages'):
    print('elle kurulum başarısız, adb ile kuruluyor', adb('install', '-g', apk))
sh('am clear-debug-app')
sh(f'monkey -p {APP} -c android.intent.category.LAUNCHER 1')
time.sleep(6)
shot('00-ilk')
tap('Kuruluma başla')
for step in range(6):
    shot(f'sihirbaz-{step}')
    if not tap('Hayır, tüm uygulamalar', 'Şimdi değil', 'İzin ver', 'Başla', exact=True, tries=1):
        break
time.sleep(1)
shot('01-acik-durum-kapali')
tabs = ('Durum', 'Strateji', 'Uygulamalar', 'Ayarlar')


def tour(prefix):
    for tab in tabs:
        tap(tab, exact=True, wait=2)
        shot(f'{prefix}-{tab.lower()}')
    tap('Durum', exact=True, wait=2)


tour('02-acik-kapali')
sh('cmd uimode night yes'); time.sleep(4)
tour('03-koyu-kapali')
sh('cmd uimode night no'); time.sleep(4)
# Büyük düğme: açıklaması "Bağlan" ile başlar.
if not tap('Bağlan', wait=3):
    sh('input tap 540 1000'); time.sleep(3)
shot('04-izin')
tap('Tamam', 'OK', exact=True, wait=2)
for i in range(40):
    now = words(nodes())
    if any(w.startswith('Bağlandı') for w in now):
        break
    time.sleep(3)
time.sleep(4)
shot('05-acik-bagli')
tour('06-acik-bagli')
sh('cmd uimode night yes'); time.sleep(4)
tour('07-koyu-bagli')
print(sh(f'dumpsys package {APP} | grep versionName'))
