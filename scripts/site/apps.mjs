import { download, code, ext, faq, table, repo, latest, linuxInstall, linuxRemove, windowsInstall, shot, walk } from './layout.mjs';
import { pictures } from './pictures.mjs';

const updated = '2027-01-01';
const windowsUpdated = '2027-01-02';

const windowsWalk = `<h2 id="kurulum">Düğmeye bastıktan sonra ne yapacaksınız?</h2>
${walk([
  ['İnen dosyayı açın', `<p>Dosya yaklaşık 80 MB, inmesi birkaç dakika sürebilir. Bitince tarayıcının <b>sağ üst köşesinde</b> görünür. Adı <b>DpiBypass-Setup</b> ile başlar, üstüne tıklayın.</p><p class="small">Göremiyorsanız klavyede <kbd>Ctrl</kbd> ve <kbd>J</kbd> tuşlarına birlikte basın. İndirdiklerinizin listesi açılır.</p>`, `<div class="on-chrome">${shot(pictures.chromeDone)}</div>`, `<details class="fold edge"><summary>Microsoft Edge “yaygın olarak indirilen bir dosya değil” diyorsa</summary>
<p>Edge, az kişinin indirdiği dosyaları siz onaylayana kadar tutar. Şöyle geçilir:</p>
<ol class="edge-steps"><li><p>Uyarının üstüne gelin, çıkan <b>⋯</b> düğmesine basın.</p>${shot(pictures.edgeMore)}</li><li><p><b>Sakla</b> yazısına basın.</p>${shot(pictures.edgeKeep)}</li><li><p><b>Sil</b> yazısına değil, yanındaki <b>oka</b> basın.</p>${shot(pictures.edgeArrow)}</li><li><p><b>Yine de sakla</b> yazısına basın.</p>${shot(pictures.edgeKeepAnyway)}</li><li><p><b>Dosya aç</b> yazısına basın.</p>${shot(pictures.edgeOpen)}</li></ol></details><script>if('edge' in document.documentElement.dataset)document.querySelector('.edge').open=true</script>`],
  ['Mavi uyarı çıkarsa “Ek bilgi”ye basın', '<p>Çıkmazsa bu adımı ve sonrakini atlayın. Mavi pencerede <b>Ek bilgi</b> yazısına basın.</p><p class="small">Uyarı, programın ücretli dijital imzası olmadığı için çıkar. Dosyanın zararlı olduğunu söylemez, güvenli olduğunu da söylemez. Yalnızca bu siteden indirdiğiniz dosyada devam edin. Emin değilseniz önce <a href="/guvenli-mi/#dogrulama">gerçek dosya olduğunu doğrulayın</a>.</p>', shot(pictures.windowsWarning, 'Bu resim İngilizce bir Windows’tan. Sizde “Ek bilgi” ya da “Daha fazla bilgi” yazar.', 'mid')],
  ['“Yine de çalıştır”a basın', '<p>Pencerenin altında <b>Yine de çalıştır</b> düğmesi çıkar, ona basın.</p><p>Windows ardından bir kez daha izin ister. <b>Evet</b> deyin.</p>', shot(pictures.windowsRun, 'Sizde “Yine de çalıştır” yazar.', 'mid')],
  ['“Kur” düğmesine basın', '<p>Kutuları olduğu gibi bırakın, başka bir şey seçmeniz gerekmez. Yüzde yazısı 100 olana kadar bekleyin.</p>', shot(pictures.windowsSetup)],
  ['“Uygulamayı aç” düğmesine basın', '<p>Kurulum bitince <b>Her şey hazır</b> yazar. Mavi düğmeye basınca program açılır.</p>', shot(pictures.windowsDone)],
  ['Büyük yuvarlak düğmeye basın', '<p>Windows izin sorarsa <b>Evet</b> deyin. Program çalışan yolu kendisi arar, biraz bekleyin. Yeşil <b>Koruma açık</b> yazısını görünce hazırsınız.</p><p>Discord önceden açıksa tamamen kapatıp yeniden açın: saatin yanındaki <b>^</b> okuna basın, Discord simgesine sağ tıklayın, <b>Discord’dan çık</b> deyin.</p>', shot(pictures.windowsOn)]
])}
<h3>Takıldınız mı?</h3>
${faq([
  ['Mavi pencerede “Yine de çalıştır” yok', '<p>Windows 11’deki <b>Akıllı Uygulama Denetimi</b> açıksa imzasız programların hiçbirine izin vermez, tek programa izin verme seçeneği de yoktur. <b>Windows Güvenliği → Uygulama ve tarayıcı denetimi</b> bölümünden kapatılabilir. Bu, bütün programlar için bir korumayı kapatmak demektir. İstemiyorsanız bu bilgisayara kurmayın.</p>'],
  ['Kurdum ama programı bulamıyorum', '<p>Klavyedeki Windows tuşuna basın, <b>DPI Bypass</b> yazın ve Enter’a basın. Program zaten açıksa simgesi saatin yanındaki <b>^</b> okunun altındadır.</p>'],
  ['Koruma açık ama Discord açılmıyor', '<p>Discord’dan tamamen çıkıp yeniden açın. Olmazsa programın ana ekranındaki <b>Yeniden dene</b> yazısına basın. <a href="/sorun-giderme/">Diğer çözümler</a></p>']
])}`;

const androidWalk = `<h2 id="kurulum">Düğmeye bastıktan sonra ne yapacaksınız?</h2>
${walk([
  ['“Yine de indir”e dokunun', '<p>Chrome “Dosya zararlı olabilir” diye sorarsa <b>Yine de indir</b> yazısına dokunun.</p><p class="small">Chrome bunu mağaza dışından inen uygulama dosyalarında sorar. Soru dosyanın zararlı olduğunu söylemez, güvenli olduğunu da söylemez. Yalnızca bu siteden indirdiğiniz dosyada devam edin.</p>', shot(pictures.androidKeep, '', 'phone')],
  ['“Aç”a dokunun', '<p>İndirme bitince <b>Dosya indirildi</b> yazar. Yanındaki <b>Aç</b> yazısına dokunun.</p><p class="small">Kaçırdıysanız köşedeki <b>⋮</b> düğmesine, sonra <b>İndirilenler</b>’e dokunun. Dosya listenin başındadır.</p>', shot(pictures.androidOpen, '', 'phone')],
  ['Kuruluma izin verin', '<p><b>Ayarlar</b>’a dokunun. Açılan sayfada <b>Bu kaynaktan izin ver</b> düğmesini açın.</p><p class="small">Bunu bir kez yaparsınız. Kurduktan sonra aynı yerden kapatabilirsiniz.</p>', shot(pictures.androidSettings, '', 'phone') + shot(pictures.androidAllow, '', 'phone')],
  ['“Yükle”ye, sonra “Aç”a dokunun', '<p>Soru kendiliğinden gelmezse bir kez geri dönün. <b>Yükle</b> deyin, birkaç saniye bekleyin, sonra <b>Aç</b>’a dokunun.</p>', shot(pictures.androidInstall, '', 'phone') + shot(pictures.androidInstalled, '', 'phone')],
  ['“Kuruluma başla”ya dokunun', '<p>Bildirim izni isterse <b>İzin ver</b> deyin. Sonra <b>Kuruluma başla</b>’ya dokunun.</p><p>“Yalnızca Discord için mi çalışsın?” diye sorarsa ve engelli siteleri de açmak istiyorsanız <b>Hayır, tüm uygulamalar</b> deyin. Kısayol sorusunda <b>Şimdi değil</b> diyebilirsiniz. En sonda <b>Başla</b>’ya dokunun.</p>', shot(pictures.androidStart, '', 'phone')],
  ['Büyük yuvarlak düğmeye dokunun', '<p>Üzerinde <b>Bağlan</b> yazar.</p>', shot(pictures.androidButton, '', 'phone')],
  ['“Tamam”a dokunun', '<p>Android VPN izni ister, <b>Tamam</b> deyin. Birkaç saniye bekleyin. <b>Koruma açık</b> yazınca hazırsınız.</p><p>Discord açıksa kapatıp yeniden açın.</p><p class="small">Bu izin telefonun içinde kalır. Trafiğiniz bir VPN sunucusuna gitmez. <a href="#vpn-izni">Neden gerekiyor?</a></p>', shot(pictures.androidVpn, '', 'phone') + shot(pictures.androidOn, '', 'phone')]
])}
<p class="small walk-note">Resimler uygulamanın yayındaki sürümünden, Android 14’te alındı. Telefonunuzun markasına göre yazılar biraz değişebilir.</p>
<h3>Takıldınız mı?</h3>
${faq([
  ['Samsung’da “Otomatik Engelleyici” yüklemeye izin vermiyor', '<p>Samsung telefonlarda bu koruma, mağaza dışındaki uygulamaları durdurur. <b>Ayarlar → Güvenlik ve gizlilik → Otomatik Engelleyici</b> bölümünden kapatın, DPI Bypass’ı kurun, sonra yeniden açın.</p>'],
  ['Google Play Protect uyarı veriyor', '<p>Play Protect, tanımadığı uygulamalarda <b>Uygulamayı tara</b> seçeneğini gösterir. Ona dokunun, tarama bitince kurulum devam eder. Tarama uygulamanın zararlı olduğunu söylerse kurmayın ve ' + ext(`${repo.android}/issues`, 'bize bildirin') + '.</p>'],
  ['Koruma açık ama Discord açılmıyor', '<p>Discord’u son uygulamalar ekranından kapatıp yeniden açın. Olmazsa <b>Ayarlar → Bir sorun mu var?</b> bölümüne bakın. <a href="/sorun-giderme/#android">Diğer çözümler</a></p>']
])}`;

export const windows = {
  route: '/windows/', app: 'windows', os: 'Windows 10, Windows 11', crumb: 'Windows', updated: windowsUpdated,
  title: 'DPI Bypass Windows indir: VPN’siz Discord (10 ve 11)',
  description: 'DPI Bypass’ın Windows 10 ve 11 sürümünü indirin. Discord’a ve engelli sitelere VPN’siz bağlanın. Kurulum, kapsam ayarı, güncelleme ve kaldırma adımları.',
  h1: 'DPI Bypass Windows', card: 'Windows 10 ve 11 için DPI Bypass',
  lead: '<p>Discord’u ve engelli siteleri bilgisayarınızda VPN’siz açan ücretsiz program. Windows 10 ve 11’de çalışır.</p>',
  hero: download('windows'),
  walk: windowsWalk,
  body: `
<h2 id="nasil">DPI bypass Windows’ta nasıl çalışır?</h2>
<p>Discord ve birçok site, bağlantının ilk paketinde yazan site adına bakılarak engellenir. Bu denetimin adı DPI’dır. Program o paketi bilgisayarınızda farklı biçimde, örneğin ikiye bölerek gönderir. Denetim site adını okuyamazsa bağlantıyı kesemez, sunucu ise paketi eksiksiz alır.</p>
<p>Hangi yolun işe yaradığı internet sağlayıcınıza göre değişir. Bu yüzden program 14 hazır yöntemi Discord’a gerçek bağlantılar kurarak dener, çalışanı o ağ için saklar. Türk Telekom, Turkcell, Superonline, Vodafone ve TurkNet için ayrı deneme sıraları vardır. Hiçbiri çalışmazsa bunu açıkça söyler.</p>
<p>Trafiğiniz başka bir sunucudan geçmez, IP adresiniz değişmez. İndirme, oyun ve ses paketlerine dokunulmaz. <a href="/dpi-nedir/">DPI’ın çizimlerle anlatımı</a></p>
<h2 id="kapsam">Neyi koruyacağını seçin</h2>
<p>Bir şey seçmek zorunda değilsiniz, hazır gelen seçenekle başlayın. Değiştirmek isterseniz <b>Neler korunsun</b> sayfasında dört seçenek vardır.</p>
${shot(pictures.windowsScope, '', 'wide')}
${table('Windows sürümündeki kapsam seçenekleri', ['Seçenek', 'Ne zaman uygun?'], [
  ['Yalnızca Discord', 'Discord uygulaması ve Discord adresleri dışında hiçbir şeye dokunulmasın istiyorsanız.'],
  ['Discord ve engelli siteler (önerilen)', 'Discord’un yanında listedeki engelli siteler de açılsın istiyorsanız. Hangi programdan girdiğiniz fark etmez.'],
  ['Engelli siteler ve tarayıcıdaki her site', 'Bir site uygulamada açılıyor ama tarayıcıda açılmıyorsa.'],
  ['Tüm sistem', 'Bütün programlar kapsansın istiyorsanız.']
])}
<p>Listede olmayan bir siteyi <b>Siteler</b> sayfasından ekleyebilirsiniz. Alt alan adları kendiliğinden kapsanır.</p>
<h2 id="ozellikler">Bilmenizde fayda olanlar</h2>
<ul><li><b>Arka planda kalır.</b> Pencereyi kapatmak korumayı kapatmaz. Simge, saatin yanındaki <b>^</b> okunun altında olabilir.</li>
<li><b>Ağ değişince yeniden arar.</b> Daha önce gördüğü ağda kayıtlı yöntemi ilk sırada dener. Bağlantıyı yarım saatte bir de kendisi denetler.</li>
<li><b>Şifreli DNS kullanır.</b> Sorgular Cloudflare’e, ulaşılamazsa Google ve Quad9’a şifreli gider.</li>
<li><b>Ping düşürme</b> özelliği, hattınız indirme ya da yükleme ile dolduğunda devreye girer. <a href="/ping-dusurme/">Neyi düşürüp neyi düşüremediğini okuyun.</a></li></ul>
<h2 id="diger-yollar">Başka kurulum yolları</h2>
<p><b>Kurmadan kullanmak:</b> ${ext(latest('windows'), 'Sürüm sayfasındaki')} <b>DpiBypass-Portable</b> zip dosyasını bir klasöre çıkarıp çalıştırın.</p>
<p><b>Tek satırla kurmak:</b> PowerShell’i açıp yapıştırın. Betik son sürümü indirir, yayımlanan SHA256 listesiyle doğrular ve kurar. Çalıştırmadan önce ${ext(`${repo.windows}/blob/main/scripts/install.ps1`, 'GitHub’da okuyabilirsiniz')}.</p>
${code(windowsInstall)}
<h2 id="guncelleme">Güncelleme ve kaldırma</h2>
<p>Yeni sürüm çıkınca uygulama neler değiştiğini gösterir ve sorar. <b>İndir ve kur</b> derseniz dosyayı indirir, özetini doğrular ve kurar. Taşınabilir sürüm kendini kurmaz, indirme sayfasını açar.</p>
<p>Kaldırmak için <b>Windows Ayarları → Uygulamalar</b> bölümünden DPI Bypass’ı seçin. DNS ve ağ kartı ayarlarınız eski hâline döner, paket sürücüsü de kaldırılır.</p>
<h2 id="secenekler">Windows için DPI araçları: hangisi size uyar?</h2>
<p>Hepsi ücretsizdir ve VPN kullanmadan çalışabilir. Fark, yöntemi kimin seçtiğindedir.</p>
${table('Windows için DPI araçları', ['Araç', 'Windows sürümü', 'Kullanımı', 'Kime uyar?'], [
  ['DPI Bypass', '10 ve 11, 64 bit', 'Tek düğmeli Türkçe uygulama. Yöntemi kendisi bulur.', 'Ayarla uğraşmak istemeyenlere.'],
  [ext('https://github.com/cagritaskn/GoodbyeDPI-Turkey', 'GoodbyeDPI-Turkey'), '7, 8, 10 ve 11', 'Komut dosyaları. Ana dosya çalışmazsa diğerlerini siz denersiniz.', 'Eski Windows kullananlara, program kurmak istemeyenlere.'],
  [ext('https://github.com/cagritaskn/SplitWire-Turkey', 'SplitWire-Turkey'), '10 ve 11', 'Birçok aracı tek pencerede toplar. Yöntemi çoğunlukla siz seçersiniz.', 'Paket bölmenin işe yaramadığı hatlara.'],
  [ext('https://github.com/bol-van/zapret', 'Zapret'), 'Windows, Linux ve modemler', 'Komut satırı ve ayar dosyaları.', 'Her ayrıntıyı kendisi belirlemek isteyenlere.']
], 'cards')}
<p>İki aracı aynı anda açık bırakmayın. <a href="/goodbyedpi-alternatifi/">Ayrıntılı karşılaştırma ve geçiş adımları</a></p>
<h2 id="gereksinimler">Dosya bilgileri ve gereksinimler</h2>
${table('DPI Bypass Windows dosya bilgileri', ['Bilgi', 'Değer'], [
  ['Windows sürümü', 'Windows 10 (1809 ve sonrası) ya da Windows 11, 64 bit'],
  ['Dosya', 'DpiBypass-Setup (EXE), yaklaşık 80 MB. Kurulumsuz kullanmak isteyenler için ZIP de var.'],
  ['Fiyat', 'Ücretsiz. Reklam, üyelik ya da ücretli sürüm yok.'],
  ['Dil', 'Türkçe'],
  ['Lisans', `GPL-3.0, ${ext(repo.windows, 'kaynak kodu GitHub’da açık')}`],
  ['İzin', 'Ağ işlemleri için yönetici onayı ister.'],
  ['Geliştirici', 'Atom (@atomvyn)']
])}
<h2 id="sorular">Sık sorulanlar</h2>
${faq([
  ['Windows 11’de çalışıyor mu?', '<p>Evet, 64 bit Windows 11’de çalışır. Yalnız <b>Akıllı Uygulama Denetimi</b> açıksa Windows kurulumu durdurur, çünkü bu ayar imzasız programlara izin vermez. <a href="#kurulum">Ne yapabileceğinizi kurulum adımlarının altında yazdık.</a></p>'],
  ['İnternetimi yavaşlatır mı, ping’im artar mı?', '<p>Yalnızca bağlantının başındaki paket işlenir, sonrası olduğu gibi geçer. Trafik uzak bir sunucuya uğramadığı için VPN’lerdeki yol uzaması da olmaz.</p>'],
  ['Bilgisayar açılınca kendisi başlar mı?', '<p>İsterseniz evet. Programın <b>Ayarlar</b> bölümünde <b>Windows açılışında başlat</b> ve <b>Uygulama açılınca korumayı da aç</b> seçeneklerini açın.</p>'],
  ['Windows 7, 8 ya da 32 bit destekleniyor mu?', '<p>Hayır. Windows 7 ve 8 kullanıyorsanız GoodbyeDPI bu sürümleri destekler. <a href="/goodbyedpi-alternatifi/">Karşılaştırmaya bakın.</a></p>'],
  ['Discord’un Microsoft Store sürümünde çalışır mı?', '<p>Uygulama kararlı, PTB, Canary ve Microsoft Store sürümlerini otomatik algılar.</p>'],
  ['GoodbyeDPI ya da Zapret ile birlikte açık kalabilir mi?', '<p>Önermiyoruz. İkisi de aynı paketleri değiştirmeye çalışır. Önce diğerini kaldırın. <a href="/goodbyedpi-alternatifi/#gecis">Geçiş adımları</a></p>'],
  ['Oyunların hile korumasıyla sorun çıkar mı?', '<p>Uygulama WinDivert adlı açık kaynak paket sürücüsünü kullanır ve bazı hile korumaları bu sürücüyü engelleyebilir. Oyununuz uyarı verirse oynarken DPI Bypass’ı kapatın. <a href="/guvenli-mi/#oyunlar">Ayrıntılar</a></p>']
])}`,
  next: [['/discord/', 'Discord’a VPN’siz giriş rehberi', 'Kurulumdan ilk girişe kadar, telefonla birlikte.'], ['/sorun-giderme/#windows', 'Windows’ta sorun giderme', 'Açılmayan site, görünmeyen pencere, bozulan DNS.']]
};

export const android = {
  route: '/android/', app: 'android', os: 'Android 8.0 ve üzeri', crumb: 'Android', updated,
  title: 'DPI Bypass APK indir: Android’de VPN’siz Discord',
  description: 'DPI Bypass Android APK’sının son sürümünü indirin. Root gerekmez. Android 8.0 ve üzeri telefon ve tabletlerde kurulum, yerel VPN izni ve uygulama seçimi.',
  h1: 'DPI Bypass Android', card: 'Android 8.0 ve üzeri için DPI Bypass APK',
  lead: '<p>Discord’u ve engelli siteleri telefonunuzda VPN’siz açan ücretsiz uygulama. Android 8.0 ve üzerinde çalışır, root gerekmez.</p>',
  hero: download('android'),
  walk: androidWalk,
  body: `
<h2 id="vpn-izni">Neden VPN izni istiyor?</h2>
<p>Root olmayan bir telefonda uygulamaların trafiğine dokunmanın yolu, Android’in VPN arayüzünü kullanmaktır. DPI Bypass bu arayüzü telefonun <em>içinde</em> bir tünel açmak için kullanır. Trafiğiniz uzaktaki bir VPN sunucusuna gitmez, IP adresiniz değişmez.</p>
<p>Android aynı anda tek bir VPN uygulamasına izin verir. Başka bir VPN açıksa DPI Bypass’ı açtığınızda o kapanır.</p>
<h2 id="uygulamalar">Hangi uygulamaları kapsasın?</h2>
<p>Bir şey seçmek zorunda değilsiniz. Değiştirmek isterseniz <b>Uygulamalar</b> sekmesinde üç seçenek vardır.</p>
${shot(pictures.androidScope, '', 'phone')}
${table('Android sürümündeki kapsam seçenekleri', ['Seçenek', 'Ne olur?'], [
  ['Tümü', 'Telefondaki bütün uygulamalar DPI Bypass üzerinden bağlanır.'],
  ['Seçili', 'Sadece işaretledikleriniz girer. Banka ve oyun uygulamalarınız hiç etkilenmez.'],
  ['Hariç', 'İşaretledikleriniz dışarıda kalır.']
])}
<h2 id="vpn-tuneli">VPN’inizle birlikte kullanmak</h2>
<p>Windscribe ya da Proton VPN gibi bir hizmetin <b>WireGuard yapılandırma dosyası</b> varsa DPI Bypass’ın <b>VPN Tüneli</b> ekranına ekleyebilirsiniz. Seçtiğiniz uygulamalar VPN’den, Discord gibi uygulamalar yerel yöntemden, kalanı doğrudan çıkar. Böylece iki uygulama arasında seçim yapmanız gerekmez.</p>
<h2 id="kolayliklar">İşinize yarayabilecekler</h2>
<ul><li><b>Hızlı Ayarlar düğmesi:</b> Wi-Fi ve Bluetooth düğmelerinin yanından açıp kapatın.</li>
<li><b>5 dakika ara ver:</b> VPN açıkken çalışmayan bir uygulama için bağlantıyı 5 dakika kapatır, sonra kendisi bağlanır.</li>
<li><b>Bir sorun mu var?:</b> Ayarlar’daki bu ekran ağı, DNS’i ve engelli siteleri sırayla denetler, ne yapacağınızı söyler.</li>
<li><b>Cihaz açılınca otomatik bağlan:</b> Telefonu yeniden başlatınca bağlantı kendiliğinden kurulur.</li></ul>
<h2 id="guncelleme">Güncelleme</h2>
<p>Yeni sürüm çıkınca uygulama haber verir ve neler eklendiğini gösterir. İndirme tarayıcıda yapılır, kurulumu Android’in kendisi yapar ve imzayı denetler. Yeni APK’yı eskisinin üzerine kurmanız yeterlidir, ayarlarınız kalır.</p>
<h2 id="sorular">Sık sorulanlar</h2>
${faq([
  ['Google Play’de var mı?', `<p>Hayır. Dosyayı yalnızca projenin ${ext(latest('android'), 'GitHub sürüm sayfasından')} indirin. Aynı adla başka yerlerde paylaşılan APK’lar bize ait değildir.</p>`],
  ['iPhone’da çalışır mı?', '<p>Hayır, APK yalnızca Android içindir. iPhone ve iPad için bir DPI Bypass uygulaması yok.</p>'],
  ['Pilimi tüketir mi?', '<p>Bağlantı açık kaldığı sürece uygulama arka planda çalışır. Kullanımı <b>Ayarlar → Bu uygulama ne kadar kaynak yiyor?</b> bölümünden görebilirsiniz. Kapsamı “Seçili” yapmak işlenen trafiği azaltır.</p>'],
  ['Hotspot’a bağlanan bilgisayarda da işe yarar mı?', '<p>Hayır. Uygulama yalnızca kurulu olduğu telefonun trafiğini işler. Bilgisayara <a href="/windows/">Windows</a> ya da <a href="/linux/">Linux</a> sürümünü kurun.</p>']
])}`,
  next: [['/discord/', 'Discord’a VPN’siz giriş rehberi', 'Kurulumdan ilk girişe kadar.'], ['/sorun-giderme/#android', 'Android’de sorun giderme', 'Bağlanmıyor, arka planda kapanıyor, bir uygulama açılmıyor.']]
};

export const linux = {
  route: '/linux/', app: 'linux', os: 'Linux', crumb: 'Linux', updated,
  title: 'DPI Bypass Linux: Ubuntu, Fedora, Arch kurulumu',
  description: 'DPI Bypass’ı Ubuntu, Debian, Mint, Fedora, Arch ve openSUSE’ye tek komutla kurun. Discord’u VPN’siz açın. Masaüstü uygulaması, komutlar ve kaldırma.',
  h1: 'DPI Bypass Linux', card: 'Ubuntu, Fedora, Arch ve diğerleri için DPI Bypass',
  lead: '<p>Discord’u ve engelli siteleri Linux’ta VPN’siz açar. Tek komutla kurulur, sistemle birlikte başlar. Masaüstü uygulamasından ya da terminalden yönetirsiniz.</p>',
  body: `
<h2 id="kurulum">Kurulum</h2>
<ol class="steps"><li><h3>Komutu çalıştırın</h3><p>Betik dağıtımınızı tanır, gereken paketleri kurar ve servisi başlatır. Yönetici yetkisi ister; önce ${ext(`${repo.linux}/blob/main/install.sh`, 'GitHub’da okumanızı')} öneririz.</p>${code(linuxInstall)}</li>
<li><h3>Uygulamayı açın</h3><p>Uygulamalar menüsünde <b>DPI Bypass</b> adıyla görünür. Terminalden <code>dpi-bypass-gui</code> ile de açılır.</p></li>
<li><h3>Discord’u yeniden başlatın</h3><p>Durum sayfasında <b>Koruma etkin</b> yazınca Discord’u ya da tarayıcınızı kapatıp açın.</p></li></ol>
<figure class="shot wide"><img class="on-light" src="/assets/img/linux-durum-light-872.webp" srcset="/assets/img/linux-durum-light-872.webp 872w, /assets/img/linux-durum-light.webp 1744w" sizes="(min-width: 960px) 680px, 92vw" width="872" height="650" loading="lazy" decoding="async" alt="DPI Bypass Linux uygulamasının Durum sayfası: Koruma etkin yazısı, Korumayı kapat düğmesi, operatör, ağ, yöntem ve DNS bilgileri."><img class="on-dark" src="/assets/img/linux-durum-dark-872.webp" srcset="/assets/img/linux-durum-dark-872.webp 872w, /assets/img/linux-durum-dark.webp 1744w" sizes="(min-width: 960px) 680px, 92vw" width="872" height="650" loading="lazy" decoding="async" alt="DPI Bypass Linux uygulamasının Durum sayfası, koyu tema."><figcaption>Durum sayfası. Ağ bilgileri ve sayılar örnektir.</figcaption></figure>
<h2 id="dagitimlar">Hangi dağıtımlarda çalışır?</h2>
<ul><li>Ubuntu, Debian, Linux Mint, Pop!_OS, Kali</li><li>Fedora, RHEL, Rocky, Alma</li><li>Arch, Manjaro, EndeavourOS</li><li>openSUSE</li></ul>
<p>systemd, Python 3.8 ve üstü, nftables ya da iptables gerekir. Masaüstü uygulaması için GTK 4 ve libadwaita 1.2 de gerekir. Bunlar yoksa servis ve terminal komutları yine çalışır.</p>
<h2 id="komutlar">Sık kullanılan komutlar</h2>
${table('dpi-bypass komutları', ['Komut', 'Ne yapar?'], [
  ['<code>dpi-bypass status</code>', 'Genel durumu gösterir.'],
  ['<code>dpi-bypass search --wait</code>', 'Bu ağ için yöntemi yeniden arar.'],
  ['<code>dpi-bypass test</code>', 'discord.com’a erişimi sınar.'],
  ['<code>dpi-bypass set mode=all</code>', 'Bütün siteleri kapsar. Eski hâli için <code>mode=smart</code>.'],
  ['<code>dpi-bypass logs -f</code>', 'Günlüğü canlı izler.'],
  ['<code>dpi-bypass doctor</code>', 'Erişim ve grup sorunlarının nedenini söyler.']
])}
<h2 id="guncelleme">Güncelleme ve kaldırma</h2>
<p>Güncellemek için kurulum komutunu yeniden çalıştırın. Kaldırmak için:</p>
${code(linuxRemove)}
<p>Servis durduğunda ağ kuralları geri alınır. Ayar dosyalarınız <code>/etc/dpi-bypass</code> içinde kalır, isterseniz elle silebilirsiniz.</p>
<h2 id="sorular">Sık sorulanlar</h2>
${faq([
  ['Çekirdek modülü kuruyor mu?', '<p>Hayır. Yöntemler kullanıcı alanında çalışır, trafik nftables ya da iptables kurallarıyla yönlendirilir.</p>'],
  ['Oyun ve sesli görüşme etkilenir mi?', '<p>UDP trafiği, ping ve VPN bağlantıları yerel aracıdan geçmez. Yalnızca engelli sitelere giden web bağlantıları işlenir.</p>'],
  ['Masaüstü ortamı olmadan kullanılabilir mi?', '<p>Evet. Servisi ve ayarları <code>dpi-bypass</code> komutuyla yönetebilirsiniz.</p>']
])}`,
  next: [['/discord/', 'Discord’a VPN’siz giriş rehberi', 'Telefonunuz ve Windows bilgisayarınız için de adımlar.'], ['/sorun-giderme/#linux', 'Linux’ta sorun giderme', 'Erişim reddedildi, servis çalışmıyor, site açılmıyor.']]
};

export const sharing = {
  route: '/sinirsiz-paylasim/', article: true, crumb: 'Paylaşım modu', published: '2026-10-01', updated,
  title: 'Vodafone Sınırsız Modu ve internet paylaşımı rehberi',
  description: 'DPI Bypass’taki Vodafone Sınırsız Modu telefondan paylaşılan internette ne yapar, nasıl açılır, operatör sözleşmesi açısından ne anlama gelir?',
  h1: 'Telefonun internetini paylaşma modu', card: 'Vodafone Sınırsız Modu ne yapar, ne yapmaz?',
  lead: '<p>Vodafone Sınırsız Modu, telefonunuzun mobil erişim noktasına bağlanan bilgisayar, telefon ya da tablette çalışır. Paketlerin TTL değerini, bağlantı telefondan geliyormuş gibi görünecek şekilde ayarlar.</p>',
  body: `
<div class="warn"><h2 id="once">Açmadan önce bilin</h2><p>Bazı tarifelerde telefondaki internet sınırsız, paylaşım ise kotalıdır. Bu modla kotayı aşmak <b>operatör sözleşmenizin kullanım koşullarına aykırıdır</b>. Operatör yüksek kullanımı ayrıca inceleyebilir. Karar ve sonuçları size aittir.</p><p>Paylaşım hakkınızı tarifenizin koşullarından ya da operatörünüzün uygulamasından kontrol edin.</p></div>
<h2 id="nasil">Nasıl çalışır?</h2>
<p>Her internet paketinde, kaç cihazdan geçebileceğini söyleyen bir sayı vardır: TTL. Telefonun kendi paketleri operatöre 64 ile ulaşır. Paylaşılan bağlantıda telefon bu sayıyı bir azalttığı için 63 görünür. Mod, paketleri 65 ile yollar ve telefondan geçince yine 64 olur.</p>
<p>Mod Vodafone hatları için yazıldı. Başka operatörlerde aynı sonucu vereceğine dair bir ölçümümüz yok.</p>
<h2 id="acma">Nasıl açılır?</h2>
<p>DPI Bypass’ı interneti <em>paylaşan</em> telefona değil, paylaşıma <em>bağlanan</em> cihaza kurun.</p>
<ol class="steps"><li><h3>Bağlanın</h3><p>Telefonunuzda mobil erişim noktasını açın ve diğer cihazı ona bağlayın.</p></li>
<li><h3>Modu açın</h3><ul><li><b>Windows:</b> Ayarlar → Vodafone Sınırsız Modu. Ardından <b>Bu ağı kaydet</b> deyin.</li><li><b>Android:</b> Ayarlar → Vodafone Sınırsız Modu. DPI Bypass bağlantısı açık olmalıdır.</li><li><b>Linux:</b> Ayarlar → Gelişmiş → Vodafone sınırsız modu.</li></ul></li>
<li><h3>Durumu kontrol edin</h3><p>Windows’ta kartta <b>Aktif</b> ve ağınızın adı yazmalıdır. Linux’ta <code>dpi-bypass vodafone status</code> paket sayacını gösterir.</p></li></ol>
<h2 id="sinirlar">Sınırları</h2>
<ul><li>Windows ve Linux’ta mod yalnızca kaydettiğiniz ağda çalışır, ev Wi-Fi’ına dönünce kapanır.</li><li>Mod açıkken IPv6 trafiği kapatılabilir; IPv6 gerektiren ağlarda bağlantı etkilenebilir.</li><li>Uygulama tarifenizi göremez ve değiştiremez. Kotadan düşülmeyeceğini garanti etmez.</li></ul>`,
  next: [['/windows/', 'DPI Bypass Windows', 'Mobil internete bağladığınız bilgisayar için.'], ['/ping-dusurme/', 'Ping düşürme', 'Mobil hatta indirme sürerken oyun neden takılır?']]
};
