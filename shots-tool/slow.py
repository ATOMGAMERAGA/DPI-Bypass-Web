# Bir arama motoru gibi seyrek bağlanır: 10 saniyede bir, tam sayfa.
import subprocess, time, sys
pages = ["/robots.txt", "/sitemap.xml", "/", "/windows/", "/android/", "/discord/"]
ok = bad = 0
for i in range(36):
    p = pages[i % len(pages)]
    r = subprocess.run(["curl", "-s", "-m", "20", "-o", "/dev/null", "-w", "%{http_code} baglanti=%{time_connect} toplam=%{time_total}", "-A", "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)", "https://dpi.atomland.xyz" + p], capture_output=True, text=True)
    good = r.stdout.startswith("200"); ok += good; bad += not good
    if not good or float(r.stdout.split("toplam=")[1]) > 3: print(time.strftime("%H:%M:%S"), p, r.stdout, "cikis", r.returncode, flush=True)
    time.sleep(8)
print("toplam", ok, "acildi", bad, "acilmadi")
