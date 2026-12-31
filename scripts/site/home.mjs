import { downloads, icon, faq, table, platforms, latest, repo, ext } from './layout.mjs';
import { wire } from './wire.mjs';

const device = (id, text, specs, action) => `<li class="dev"><div class="dev-name">${icon(id)}<h3>${platforms[id].name}</h3></div>
<div class="dev-text"><p>${text}</p><p class="dev-spec">${specs}</p></div>
<div class="dev-act">${action}<a href="/${id}/">${platforms[id].name} kurulum rehberi</a></div></li>`;

const guides = [
  ['/discord/', 'Discord’a VPN’siz nasıl girilir?', 'Telefonda ve bilgisayarda adım adım kurulum, engelin son durumu.'],
  ['/sorun-giderme/', 'Discord ya da bir site hâlâ açılmıyor', 'Belirtiye göre çözümler: güncellemede kalan Discord, açılmayan resimler, bozulan DNS.'],
  ['/goodbyedpi-alternatifi/', 'GoodbyeDPI alternatifleri', 'GoodbyeDPI, SplitWire, Zapret, ByeDPI ve VPN ile karşılaştırma. Hangisi ne zaman daha iyi?'],
  ['/dpi-nedir/', 'DPI nedir, siteler nasıl engelleniyor?', 'DNS değiştirmek neden yetmiyor, paket bölmek neden işe yarıyor?'],
  ['/guvenli-mi/', 'DPI Bypass güvenli mi, yasal mı?', 'İstediği izinler, dosyayı doğrulama, “bilinmeyen yayımcı” uyarısı ve kaldırma.'],
  ['/ping-dusurme/', 'Ping düşürme: ne işe yarar, ne yaramaz?', 'Hat doluyken yükselen ping’in nedeni ve ölçülmüş sonuçlar.'],
  ['/sinirsiz-paylasim/', 'Telefonun internetini paylaşma modu', 'Vodafone Sınırsız Modu ne yapar, açmadan önce ne bilmelisiniz?']
];

const main = `<main id="icerik">
<div class="hero wrap"><h1><span>DPI Bypass</span> Discord’a ve engelli sitelere VPN’siz bağlanın</h1>
<div class="hero-side"><p>Türkiye’de çoğu engel, bağlantının ilk paketindeki site adına bakarak çalışır. DPI Bypass o paketi kendi cihazınızda böler. Gerisi, araya VPN sunucusu girmeden doğrudan siteye gider.</p></div>
${downloads()}</div>
${wire()}
<section class="wrap sec honest" aria-labelledby="ne-yapar"><h2 id="ne-yapar">Ne yapar, ne yapmaz</h2>
<div class="ledger"><div><h3>Yapar</h3><ul>
<li>Discord’u ve engelli siteleri kendi internet hattınızdan açar.</li>
<li>Ağınızda çalışan yöntemi gerçek bağlantı denemeleriyle bulur.</li>
<li>Wi-Fi’dan mobil veriye geçtiğinizde yöntemi yeniden arar.</li>
<li>Yalnızca Discord’u ya da seçtiğiniz uygulamaları kapsayacak kadar dar tutulabilir.</li></ul></div>
<div><h3>Yapmaz</h3><ul>
<li>IP adresinizi gizlemez, sizi anonim yapmaz.</li>
<li>Trafiğinizi başka bir ülkeden çıkarmaz.</li>
<li>IP adresi tümden kapatılmış bir siteyi açamaz.</li>
<li>Her ağda, her sitede çalışacağına söz vermez.</li></ul></div></div></section>
<section class="wrap sec" id="cihazlar" aria-labelledby="cihaz-baslik"><h2 id="cihaz-baslik">Cihazınıza göre</h2>
<ul class="devs">
${device('windows', 'Kurduktan sonra tek düğmeyle çalışır ve arka planda kalır. Neyin korunacağını siz seçersiniz: yalnızca Discord, engelli siteler, tarayıcılar ya da bütün bilgisayar.', 'Windows 10 (1809 ve sonrası) ve 11, 64 bit. Kurulumlu ya da taşınabilir.', `<a class="btn" data-release="windows" href="${latest('windows')}">${icon('download')}<span>EXE indir</span></a>`)}
${device('android', 'Root gerekmez, tek dokunuşla bağlanır. Bütün uygulamaları, yalnızca seçtiklerinizi ya da seçtikleriniz dışındakileri kapsar. Hızlı Panel’den açıp kapatabilirsiniz.', 'Android 8.0 ve üzeri telefon ve tabletler.', `<a class="btn" data-release="android" href="${latest('android')}">${icon('download')}<span>APK indir</span></a>`)}
${device('linux', 'Tek komutla kurulur, sistem servisi olarak çalışır. Bir masaüstü uygulaması ve komut satırı aracı vardır.', 'Ubuntu, Debian, Mint, Fedora, Arch, openSUSE ve systemd kullanan benzerleri.', '<a class="btn" href="/linux/#kurulum">Komutu göster</a>')}
</ul>
<p class="aside">iPhone, iPad ve Mac için DPI Bypass uygulaması yoktur.</p></section>
<section class="find" aria-labelledby="yontem-baslik"><div class="wrap find-in"><div><h2 id="yontem-baslik">Yöntemi siz aramazsınız</h2>
<ol class="steps"><li><h3>Ağınızı tanır</h3><p>Türk Telekom, Turkcell, Superonline, Superbox, Vodafone ve TurkNet hatları için ayrı bir deneme sırası vardır.</p></li>
<li><h3>Yöntemleri gerçekten dener</h3><p>Her yöntem Discord’a güvenli bir bağlantı kurularak sınanır. Araya giren sahte bir yanıt başarı sayılmaz.</p></li>
<li><h3>Ağ değişince yeniden başlar</h3><p>Çalışan yöntem o ağ için hatırlanır. Operatör kuralı değiştirirse arama kendiliğinden tekrarlanır.</p></li></ol></div>
<figure class="shot"><img class="on-light" src="/assets/img/linux-durum-light-872.webp" srcset="/assets/img/linux-durum-light-872.webp 872w, /assets/img/linux-durum-light.webp 1744w" sizes="(min-width: 960px) 560px, 92vw" width="872" height="650" loading="lazy" decoding="async" alt="DPI Bypass’ın Linux uygulamasında Durum sayfası: Koruma etkin, operatör Türk Telekom Evde İnternet, kullanılan yöntem TLS kayıt parçalama."><img class="on-dark" src="/assets/img/linux-durum-dark-872.webp" srcset="/assets/img/linux-durum-dark-872.webp 872w, /assets/img/linux-durum-dark.webp 1744w" sizes="(min-width: 960px) 560px, 92vw" width="872" height="650" loading="lazy" decoding="async" alt="DPI Bypass’ın Linux uygulamasında Durum sayfası, koyu tema."><figcaption>Linux uygulamasının Durum sayfası. Ağ bilgileri ve sayılar örnektir.</figcaption></figure></div></section>
<section class="wrap sec" aria-labelledby="fark-baslik"><h2 id="fark-baslik">Sürümler arasındaki farklar</h2>
${table('Windows, Android ve Linux sürümlerinin özellikleri', ['Özellik', 'Windows', 'Android', 'Linux'], [
  ['Yöntemi kendisi bulur', 'Var', 'Var', 'Var'],
  ['Neyi kapsar', 'Yalnızca Discord, engelli siteler, tarayıcılar, bütün sistem', 'Bütün uygulamalar, seçilenler, seçilenler dışındakiler', 'Engelli siteler ya da bütün siteler'],
  ['DNS', 'Şifreli: Cloudflare, yedekte Google ve Quad9', 'Cloudflare, AdGuard, Google ya da kendi adresiniz', 'Şifreli: Cloudflare, Google ya da Quad9'],
  ['<a href="/ping-dusurme/">Ping düşürme</a>', 'Var (Beta)', 'Var, “Düşük ping” adıyla', 'Var (Beta)'],
  ['Güncelleme', 'Uygulama indirir ve kurar', 'Uygulama haber verir, dosyayı tarayıcı indirir', 'Kurulum komutu yeniden çalıştırılır'],
  ['İzin', 'Yönetici onayı', 'Yerel VPN izni, root gerekmez', 'Kurulumda sudo']
])}</section>
<section class="wrap sec" id="rehberler" aria-labelledby="rehber-baslik"><h2 id="rehber-baslik">Rehberler</h2>
<ul class="guides">${guides.map(([h, t, d]) => `<li><a href="${h}">${t}</a><p>${d}</p></li>`).join('')}</ul></section>
<section class="wrap sec split" id="sss" aria-labelledby="sss-baslik"><h2 id="sss-baslik">Sık sorulanlar</h2>
${faq([
  ['DPI Bypass ücretsiz mi?', '<p>Evet, üç sürüm de ücretsizdir. Kaynak kodları GPL-3.0 lisansıyla GitHub’da açıktır.</p>'],
  ['VPN’den farkı ne?', '<p>VPN bütün trafiğinizi başka bir sunucuya taşır. DPI Bypass yalnızca bağlantının başındaki paketi cihazınızda yeniden biçimlendirir, trafik doğrudan siteye gider. Bu yüzden ülkeniz ve IP adresiniz değişmez.</p><p><a href="/goodbyedpi-alternatifi/#vpn">VPN mi, DPI aracı mı?</a></p>'],
  ['İnternetim yavaşlar mı?', '<p>Windows’ta yalnızca bağlantının ilk paketine dokunulur; indirme, oyun ve ses paketleri işlenmez. Linux’ta yalnızca engelli sitelere giden bağlantılar bilgisayarınızın içindeki bir aracıdan geçer. Android’de trafik telefonun içindeki bir tünelden geçer; hız cihaza ve ağa göre değişebilir.</p>'],
  ['Windows neden “bilinmeyen yayımcı” diyor?', '<p>Dosyalar henüz dijital olarak imzalı değil. Yalnızca projenin GitHub sayfasından indirin ve isterseniz SHA256 özetini karşılaştırın.</p><p><a href="/guvenli-mi/#dogrulama">Dosyayı doğrulama adımları</a></p>'],
  ['Android neden VPN izni istiyor?', '<p>Android’de root olmadan ağ paketlerine dokunmanın yolu, telefonun içinde yerel bir VPN arayüzü açmaktır. Trafik uzaktaki bir VPN sunucusuna gönderilmez.</p>'],
  ['Discord dışında hangi siteler açılır?', '<p>Uygulamalarda, engellendiği bilinen adreslerden oluşan bir liste hazır gelir. Listede olmayan bir alan adını kendiniz de ekleyebilirsiniz. Windows ve Linux sürümleri, açamadığınız yeni siteleri kendiliğinden deneyip listeye ekler.</p>']
])}</section>
<section class="wrap open" aria-labelledby="acik-baslik"><h2 id="acik-baslik">Kodu açık</h2><p>Ne yaptığını merak ediyorsanız bakabilir, hatayı bildirebilir ya da düzeltebilirsiniz: ${ext(repo.windows, 'Windows')}, ${ext(repo.android, 'Android')} ve ${ext(repo.linux, 'Linux')} depoları.</p></section>
</main>`;

export default {
  route: '/', updated: '2027-01-01', main,
  title: 'DPI Bypass indir: Discord ve engelli siteler VPN’siz',
  description: 'DPI Bypass; Windows, Android ve Linux için ücretsiz ve açık kaynak. Discord’a ve engelli sitelere VPN sunucusu olmadan, kendi hattınızdan bağlanın.',
  h1: 'DPI Bypass: Discord’a ve engelli sitelere VPN’siz bağlanın',
  card: 'Discord’a ve engelli sitelere VPN’siz bağlanın'
};
