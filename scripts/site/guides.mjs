import { downloads, code, ext, faq, table, repo, latest } from './layout.mjs';
import { wire } from './wire.mjs';

const published = '2027-01-01';
const updated = '2027-01-01';

export const discord = {
  route: '/discord/', article: true, crumb: 'Discord’a giriş', published, updated,
  title: 'Discord’a VPN’siz nasıl girilir? (2027 rehberi)',
  description: 'Discord’a VPN kullanmadan girmek için Windows, Android ve Linux adımları. DNS değiştirmek neden yetmiyor, Discord yasağı kalktı mı, açılmazsa ne yapmalı?',
  h1: 'Discord’a VPN’siz nasıl girilir?', card: 'Discord’a VPN’siz nasıl girilir?',
  lead: '<p>Cihazınıza DPI Bypass’ı kurun, açın ve Discord’u yeniden başlatın. Discord engeli, bağlantının ilk paketindeki site adına bakarak çalışır. Uygulama bu paketi cihazınızda böldüğü için VPN sunucusuna gerek kalmaz.</p>',
  hero: downloads(),
  body: `
<h2 id="durum">Discord yasağı kalktı mı?</h2>
<p><b>1 Ocak 2027 itibarıyla hayır.</b> Discord’a erişim Ekim 2024’te Ankara 1. Sulh Ceza Hakimliği kararıyla engellendi. ${ext('https://www.kocaelitv.com.tr/discord-neden-acilmiyor-coktu-mu-14-aralik-discord-erisim-engeli-kalkti-mi', '14 Aralık 2026 tarihli habere göre')} engelin kaldırıldığına dair resmî bir karar yok. Ulaştırma ve Altyapı Bakanı Abdulkadir Uraloğlu’nun ${ext('https://www.gzt.com/gundem/robloxun-ardindan-gozler-discorda-cevrildi-discord-erisim-engeli-kalkti-mi-bakanliktan-yesil-isik-muhtemelen-acacagiz-4233744', 'Haziran 2026’da haberlere yansıyan sözü')} “Muhtemelen bir müddet sonra açacağız” oldu, ancak tarih verilmedi.</p>
<p>Engel kalktığında bu sayfayı güncelleyeceğiz. O gün DPI Bypass’a Discord için ihtiyacınız kalmaz.</p>
<h2 id="windows">Bilgisayarda (Windows 10 ve 11)</h2>
<ol class="steps"><li><h3>Kurun</h3><p><a href="/windows/#indir">DPI Bypass Windows’u indirin</a> ve kurulum dosyasını açın. <a href="/windows/#kurulum">Çıkan her pencerede neye basacağınız burada.</a></p></li>
<li><h3>Korumayı açın</h3><p>Büyük düğmeye basın, yönetici onayını verin. Uygulama <b>Koruma açık</b> diyene kadar bekleyin.</p></li>
<li><h3>Discord’dan tamamen çıkın</h3><p>Pencereyi kapatmak yetmez. Saatin yanındaki Discord simgesine sağ tıklayıp <b>Discord’dan çık</b> deyin, sonra yeniden açın.</p></li></ol>
<p>Discord’u tarayıcıdan kullanıyorsanız <b>Neler korunsun</b> sayfasında önerilen seçenekte kalın ve tarayıcıyı yeniden başlatın.</p>
<h2 id="android">Telefonda (Android)</h2>
<ol class="steps"><li><h3>APK’yı kurun</h3><p><a href="/android/#indir">DPI Bypass Android’i indirin</a>, açın ve kurulum iznini verin. Root gerekmez. <a href="/android/#kurulum">Resimli adımlar burada.</a></p></li>
<li><h3>“Sadece Discord”u seçin</h3><p>Uygulama telefonda Discord’u bulursa sorar. Bunu seçerseniz banka ve oyun uygulamalarınız hiç etkilenmez.</p></li>
<li><h3>Bağlanın</h3><p>Büyük düğmeye dokunup VPN isteğini onaylayın. Bu yerel bir izindir, trafiğiniz bir VPN sunucusuna gitmez.</p></li></ol>
<h2 id="linux">Linux’ta</h2>
<p><a href="/linux/#kurulum">Kurulum komutunu</a> çalıştırın, uygulamayı açın ve <b>Koruma etkin</b> yazınca Discord’u yeniden başlatın.</p>
<h2 id="iphone-mac">iPhone, iPad ve Mac’te</h2>
<p>DPI Bypass’ın bu cihazlar için sürümü yok. iPhone ve iPad’de en kolay yol güvenilir bir VPN’dir. Mac için, başka geliştiricilerin yaptığı ${ext('https://github.com/cagritaskn/GoodbyeDPI-Turkey', 'GoodbyeDPI-Turkey')} projesinin macOS desteği var. Biz denemedik.</p>
<h2 id="dns">DNS değiştirmek yeter mi?</h2>
<p>Çoğu hatta hayır. DNS, <em>discord.com</em> adının hangi adrese gittiğini söyler. DNS’i değiştirmek yanlış yönlendirmeyi düzeltir, ama bağlantı kurulurken site adı ilk pakette yine açıkça yazar ve sağlayıcı bağlantıyı orada keser. Bu yüzden 1.1.1.1 ya da 8.8.8.8 yazıp yine giremeyen çok kişi vardır. <a href="/dpi-nedir/#katmanlar">Üç engel katmanını burada anlattık.</a></p>
<h2 id="acilmazsa">Yine de açılmıyorsa</h2>
<ul><li><a href="/sorun-giderme/#guncelleme-ekrani">Discord “Checking for updates” ekranında kalıyor</a></li><li><a href="/sorun-giderme/#resimler">Yazılar geliyor ama resimler yüklenmiyor</a></li><li><a href="/sorun-giderme/#ses">Sesli kanalda “RTC Bağlanıyor” yazısı geçmiyor</a></li><li><a href="/sorun-giderme/#ilk-uc">Hiçbir şey açılmıyor</a></li></ul>
<h2 id="sorular">Sık sorulanlar</h2>
${faq([
  ['Ping’im artar mı?', '<p>DPI Bypass trafiği uzaktaki bir sunucuya taşımaz, bu yüzden VPN’lerde görülen yol uzaması olmaz. Windows ve Linux sürümleri ses ve oyun paketlerine dokunmaz.</p>'],
  ['Discord hesabıma bir şey olur mu?', '<p>Uygulama Discord’un dosyalarına, mesajlarına ve hesabınıza erişmez. Yaptığı tek şey, cihazınızdan çıkan ağ paketlerini biçimlendirmektir.</p>'],
  ['Discord’a girmek suç mu?', '<p>Bunu kaynaklarıyla <a href="/guvenli-mi/#yasal">yasal durum bölümünde</a> anlattık. Kısaca: erişim engeli internet sağlayıcısına yönelik bir yükümlülüktür.</p>'],
  ['Roblox ve Wattpad de açılır mı?', '<p>İkisinin adresleri de Windows ve Linux sürümlerinin hazır listesindedir. Web sitesinin açılması, oyunun ya da uygulamanın her bölümünün çalışacağı anlamına gelmez.</p>']
])}`,
  next: [['/sorun-giderme/', 'Sorun giderme', 'Belirtiye göre çözümler.'], ['/goodbyedpi-alternatifi/', 'Diğer araçlarla karşılaştırma', 'GoodbyeDPI, SplitWire, Zapret, ByeDPI ve VPN.']]
};

export const alternatives = {
  route: '/goodbyedpi-alternatifi/', article: true, crumb: 'GoodbyeDPI alternatifleri', published, updated,
  title: 'GoodbyeDPI alternatifi: SplitWire, Zapret, DPI Bypass',
  description: 'GoodbyeDPI çalışmıyor mu? GoodbyeDPI-Turkey, SplitWire-Turkey, Zapret, ByeDPI, VPN ve DPI Bypass karşılaştırması. Hangisi hangi durumda daha iyi, nasıl geçilir?',
  h1: 'GoodbyeDPI alternatifleri: hangisi size uyar?', card: 'GoodbyeDPI alternatifleri: hangisi size uyar?',
  lead: '<p>Yöntemi kendisi arayan, Türkçe bir uygulama istiyorsanız <b>DPI Bypass</b>. Birçok yöntemi tek pencereden kendiniz denemek istiyorsanız <b>SplitWire-Turkey</b>. Eski bir Windows’unuz varsa <b>GoodbyeDPI</b>. İnce ayar ya da modem kurulumu istiyorsanız <b>Zapret</b>.</p><p>DPI Bypass’ı biz yapıyoruz. Bu yüzden diğerlerinin daha iyi olduğu yerleri de yazdık.</p>',
  body: `
<h2 id="tablo">Yan yana</h2>
${table('DPI araçlarının karşılaştırması', ['Araç', 'Nasıl kullanılır?', 'Ne zaman daha iyi?', 'Dikkat'], [
  ['DPI Bypass<small>Windows 10/11, Android 8+, Linux</small>', 'Uygulama. Yöntemi ağa göre kendisi arar.', 'Ayarla uğraşmak istemiyorsanız, sık ağ değiştiriyorsanız, telefonda da aynı aracı istiyorsanız.', 'Mac ve iPhone yok. Windows dosyası henüz imzasız.'],
  [`${ext('https://github.com/cagritaskn/GoodbyeDPI-Turkey', 'GoodbyeDPI-Turkey')}<small>Windows 7 ve sonrası, macOS</small>`, 'Komut dosyaları. Ana dosya çalışmazsa alternatifleri elle denersiniz.', 'Windows 7 ya da 8 kullanıyorsanız, kurulum istemiyorsanız.', 'Ayar sabittir; sağlayıcı kuralı değişince başka dosyaya geçmeniz gerekebilir.'],
  [`${ext('https://github.com/cagritaskn/SplitWire-Turkey', 'SplitWire-Turkey')}<small>Windows. macOS için başka bir geliştiricinin sürümü var</small>`, 'Uygulama. WireSock, ByeDPI, Zapret ve GoodbyeDPI yöntemlerini tek yerden kurar.', 'Paket bölme hattınızda işe yaramıyorsa. WireSock yöntemi trafiği Cloudflare WARP üzerinden geçirebilir.', 'Hangi yöntemi kuracağınıza çoğunlukla siz karar verirsiniz.'],
  [`${ext('https://github.com/bol-van/zapret', 'Zapret')}<small>Linux, OpenWrt modemler, Windows</small>`, 'Komut satırı ve ayar dosyaları.', 'Bütün evi modemden kapsamak ya da her ayrıntıyı kendiniz belirlemek istiyorsanız.', 'Öğrenmesi zaman ister. Geliştirici ilk sürümü bıraktı, yerine zapret2’yi sürdürüyor.'],
  [`${ext('https://github.com/romanvht/ByeByeDPI', 'ByeByeDPI')}<small>Android, Android TV</small>`, 'Uygulama. Gerekirse komut satırı parametrelerini siz yazarsınız.', 'Parametreleri elle ayarlamak ya da ayar paylaşmak istiyorsanız.', 'Kararlı çalışması için ayarların değiştirilmesi gerekebilir.'],
  ['VPN<small>Hepsi</small>', 'Uygulama ya da sistem ayarı.', 'IP adresinizin gizlenmesini, başka ülkeden çıkmayı ya da halka açık Wi-Fi’da şifrelemeyi istiyorsanız.', 'Trafik uzaktaki bir sunucudan geçer; ping artabilir. Hizmeti veren şirkete güvenmeniz gerekir.']
], 'cards')}
<p class="small">Bilgiler 1 Ocak 2027’de projelerin kendi sayfalarından alındı. Bir yanlış görürseniz ${ext('https://github.com/ATOMGAMERAGA/DPI-Bypass-Web/issues', 'bildirin')}, düzeltelim.</p>
<h2 id="neden">GoodbyeDPI neden bir gün çalışmayı bırakıyor?</h2>
<p>GoodbyeDPI’da kullandığınız dosya tek bir ayar demektir. Sağlayıcınız denetim kuralını değiştirdiğinde ya da başka bir ağa geçtiğinizde o ayar artık uymayabilir. Bilgisayarınızda bir şey bozulmamıştır, yalnızca yöntemin değişmesi gerekir. GoodbyeDPI-Turkey bu yüzden Superonline gibi hatlar için ayrı dosyalarla gelir.</p>
<p>DPI Bypass aynı işi otomatik yapar: bilinen yöntemleri sırayla dener, çalışanı ağınız için saklar ve bozulursa yeniden arar. Bu her zaman bir yöntem bulacağı anlamına gelmez.</p>
<h2 id="gecis">GoodbyeDPI ya da SplitWire’dan geçiş</h2>
<p>İki araç aynı paketleri aynı anda değiştirmeye çalışırsa ikisi de bozulabilir. Önce eskisini kaldırın.</p>
<ol class="steps"><li><h3>GoodbyeDPI’ı kaldırın</h3><p>Klasöründeki <code>service_remove.cmd</code> dosyasına sağ tıklayıp <b>Yönetici olarak çalıştır</b> deyin. DNS ayarını değiştirdiyseniz ${ext('https://github.com/cagritaskn/GoodbyeDPI-Turkey/blob/master/REVERT.md', 'projenin geri alma rehberini')} izleyin.</p></li>
<li><h3>SplitWire kullanıyorsanız</h3><p>Kurduğunuz yöntemi uygulamanın kendi içinden kaldırın, sonra uygulamayı silin.</p></li>
<li><h3>Bilgisayarı yeniden başlatın</h3><p>Paket sürücüsü bellekten çıkar.</p></li>
<li><h3>DPI Bypass’ı kurun</h3><p><a href="/windows/#indir">Windows sürümünü indirin</a> ve korumayı açın.</p></li></ol>
<h2 id="vpn">VPN mi, DPI aracı mı?</h2>
${table('VPN ile DPI aracı arasındaki farklar', ['Soru', 'VPN', 'DPI aracı'], [
  ['Trafik nereden geçer?', 'VPN şirketinin sunucusundan', 'Doğrudan siteye'],
  ['IP adresi değişir mi?', 'Evet', 'Hayır'],
  ['Trafiği sağlayıcıdan gizler mi?', 'Evet', 'Hayır'],
  ['Ping’e etkisi', 'Sunucunun uzaklığı kadar artabilir', 'Yol uzamaz'],
  ['IP adresi kapatılmış siteyi açar mı?', 'Evet', 'Hayır'],
  ['Birine güvenmek gerekir mi?', 'VPN şirketine', 'Kurduğunuz programa']
])}
<p>Amacınız yalnızca Discord’u açmaksa DPI aracı genellikle yeterlidir. Gizlilik arıyorsanız VPN kullanın; DPI Bypass bu işi yapmaz.</p>
<h2 id="uygun-degil">DPI Bypass ne zaman doğru seçim değil?</h2>
<ul><li>Windows 7, 8 ya da 32 bit bir bilgisayarınız varsa.</li><li>Mac, iPhone ya da iPad kullanıyorsanız.</li><li>Evdeki televizyon ve konsol dahil her cihazı tek yerden kapsamak istiyorsanız. Bunun için modemde çalışan bir çözüm gerekir.</li><li>Kimliğinizi ya da konumunuzu gizlemek istiyorsanız.</li></ul>`,
  next: [['/dpi-nedir/', 'DPI nedir?', 'Bu araçların hepsinin dayandığı fikir.'], ['/windows/', 'DPI Bypass Windows', 'İndirme, kurulum ve kapsam ayarı.']]
};

const mini = (title, text, parts, label) => `<div class="method"><div class="mini" role="img" aria-label="${label}">${parts}</div><h3>${title}</h3><p>${text}</p></div>`;

export const dpi = {
  route: '/dpi-nedir/', article: true, crumb: 'DPI nedir?', published, updated,
  title: 'DPI nedir? Siteler nasıl engelleniyor, nasıl açılıyor?',
  description: 'DPI (derin paket inceleme) nedir, internet sağlayıcısı neyi görür, DNS değiştirmek engeli neden aşmaz, paket bölmek neden işe yarar? Çizimlerle, sade anlatım.',
  h1: 'DPI nedir, siteler nasıl engelleniyor?', card: 'DPI nedir, siteler nasıl engelleniyor?',
  lead: '<p>DPI (Deep Packet Inspection, derin paket inceleme), internet sağlayıcısının geçen verinin yalnızca adresine değil, içeriğine de bakmasıdır. Engelli bir siteye girmek istediğinizde bağlantının ilk paketindeki site adı okunur ve bağlantı orada kesilir.</p>',
  body: `
<h2 id="ilk-an">Bir siteye girerken ilk saniyede ne olur?</h2>
<ol class="steps"><li><h3>Adres sorulur</h3><p>Cihazınız bir DNS sunucusuna “discord.com hangi adreste?” diye sorar.</p></li>
<li><h3>Bağlantı açılır</h3><p>Gelen IP adresine bir bağlantı kurulur. Bu aşamada henüz site adı geçmez.</p></li>
<li><h3>İlk paket gider</h3><p>Tarayıcı “discord.com için şifreli bağlantı istiyorum” der. Bu mesajın adı <em>ClientHello</em>, içindeki site adı alanının adı <em>SNI</em>’dir. Şifreleme bundan sonra başlar, yani ad açıkta gider.</p></li></ol>
<p>Site adı açıkta gider, çünkü aynı adreste birçok site barınabilir ve sunucunun hangi sertifikayı göstereceğini bilmesi gerekir.</p>
<div class="hello" role="img" aria-label="ClientHello paketinin alanları: sürüm, rastgele sayı, şifreleme listesi, site adı discord.com ve diğer uzantılar. Yalnızca site adı alanı vurgulu."><span>Sürüm</span><span>Rastgele sayı</span><span>Şifreleme listesi</span><span class="sni"><small>Site adı (SNI)</small>discord.com</span><span>Diğer</span></div>
<h2 id="katmanlar">Engelin üç katmanı</h2>
${table('Engel türleri ve çözümleri', ['Katman', 'Sağlayıcı ne yapar?', 'Ne işe yarar?'], [
  ['DNS engeli', 'Sorunuza yanlış ya da boş cevap verir.', 'Şifreli DNS. Sorunun ve cevabın yolda değiştirilmesini önler.'],
  ['DPI engeli', 'İlk paketteki site adını okur, bağlantıyı keser ya da sessizce düşürür.', 'İlk paketi, denetimin adı okuyamayacağı şekilde göndermek.'],
  ['IP engeli', 'Sitenin adresine giden her şeyi kapatır.', 'Trafiği başka bir sunucudan geçirmek, yani VPN ya da proxy.']
])}
<h2 id="dns">DNS değiştirmek neden yetmiyor?</h2>
<p>DNS’i 1.1.1.1 ya da 8.8.8.8 yapmak yalnızca ilk katmanı çözer. Doğru adresi öğrenirsiniz, bağlantı da açılır, ama bir sonraki pakette site adı yine görünür. Bir site DNS değişince açılıyorsa o ağda yalnızca DNS engeli vardır. Açılmıyorsa ikinci katman da devrededir.</p>
<h2 id="yontemler">Paket nasıl değiştiriliyor?</h2>
<p>Denetim cihazı çok sayıda bağlantıyı aynı anda inceler ve her birinin paketlerini eksiksiz birleştirmesi zordur. Yöntemlerin çoğu bu sınırdan yararlanır. Sunucu ise paketleri eksiksiz birleştirdiği için aldığı veri aynıdır.</p>
<div class="methods">
${mini('Bölme', 'Paket, site adının ortasından ikiye ayrılır. Denetim parçaları birleştirmezse adı göremez.', '<span>disc</span><i></i><span>ord.com</span>', 'İki parça: disc ve ord.com')}
${mini('Ters sıra', 'İkinci parça önce gider. Sunucu sırayı düzeltir, denetim şaşırabilir.', '<span>ord.com</span><i></i><span>disc</span>', 'Önce ord.com, sonra disc')}
${mini('Sahte paket', 'Önce zararsız bir ad taşıyan paket gider, ama siteye varmadan ömrü biter. Denetim onu görür, gerçek paket arkasından geçer.', '<span class="fake">ornek.com</span><i></i><span>discord.com</span>', 'Önce zararsız bir ad taşıyan sahte paket, sonra gerçek paket')}
</div>
<p>Hangisinin çalışacağı sağlayıcıya, hatta aynı sağlayıcının farklı hatlarına göre değişir. <a href="/windows/#nasil">DPI Bypass’ın Windows sürümü</a> bunların birleşimlerinden oluşan 14, Linux sürümü 16 hazır yöntemi dener.</p>
<h2 id="ne-gorur">HTTPS varken sağlayıcı neyi görür?</h2>
<p>Hangi siteye bağlandığınızı, ne zaman ve ne kadar veri aktardığınızı görebilir. Sayfanın içeriğini, mesajlarınızı ve parolalarınızı göremez. DPI Bypass bunu değiştirmez; amacı gizlemek değil, bağlantının kesilmesini önlemektir.</p>
<h2 id="ech">Site adı ileride de şifrelenecek mi?</h2>
<p>ECH (Encrypted Client Hello) adlı yöntem, ilk paketteki site adını da şifreler. İşe yaraması için hem tarayıcının hem sitenin desteklemesi gerekir, bu yüzden bugün her sitede kullanılamaz.</p>
<h2 id="baska">DPI yalnızca engelleme için mi kullanılır?</h2>
<p>Hayır. Şirketler zararlı yazılımı yakalamak, operatörler trafiği türüne göre yönetmek için de aynı tekniği kullanır. Teknik aynıdır, fark neyin arandığıdır.</p>`,
  next: [['/discord/', 'Discord’a VPN’siz giriş', 'Bu bilgiyi kullanmak için gereken adımlar.'], ['/goodbyedpi-alternatifi/', 'Araçların karşılaştırması', 'Aynı fikri farklı biçimde uygulayan programlar.']]
};
dpi.hero = `<div class="wire-box">${wire()}</div>`;

const fix = (id, title, body) => `<section class="fix" id="${id}"><h3>${title}</h3>${body}</section>`;
export const trouble = {
  route: '/sorun-giderme/', article: true, crumb: 'Sorun giderme', published, updated,
  title: 'DPI Bypass çalışmıyor, Discord açılmıyor: çözümler',
  description: 'Discord açılmıyor, “Checking for updates”te kalıyor, resimler yüklenmiyor ya da internet gitti mi? Windows, Android ve Linux için belirtiye göre çözümler.',
  h1: 'Discord ya da bir site hâlâ açılmıyorsa', card: 'Discord ya da bir site hâlâ açılmıyorsa',
  lead: '<p>Sorunların çoğu ilk üç adımda çözülür. Olmazsa cihazınızı ya da gördüğünüz belirtiyi aşağıdan seçin.</p>',
  body: `
<h2 id="ilk-uc">Önce bu üçünü yapın</h2>
<ol class="steps"><li><h3>Uygulamayı ya da tarayıcıyı tamamen kapatıp açın</h3><p>Koruma açılmadan önce kurulan bağlantılar eski hâliyle kalır. Discord’da pencereyi kapatmak yetmez, simgesinden çıkın.</p></li>
<li><h3>Diğer araçları kapatın</h3><p>VPN, GoodbyeDPI, Zapret ya da SplitWire açıksa kapatın. Aynı paketlere iki program birden dokunmamalı.</p></li>
<li><h3>Yöntemi yeniden aratın</h3><p>Windows’ta ana ekrandaki <b>Yeniden dene</b> yazısına basın. Android’de <b>Ayarlar → Bir sorun mu var?</b>, Linux’ta <b>Yöntemi yeniden ara</b> deyin.</p></li></ol>
<h2 id="indirme">İndirirken ya da kurarken</h2>
${fix('inmiyor', 'Düğmeye bastım, dosya inmedi', `<p>Sayfayı TikTok, Instagram ya da başka bir uygulamanın içinden açtıysanız dosya inmez. Köşedeki <b>⋮</b> düğmesine, sonra <b>Tarayıcıda aç</b> yazısına dokunun. Tarayıcıda da inmiyorsa dosyayı GitHub’daki sürüm sayfasından alın: ${ext(latest('windows'), 'Windows')}, ${ext(latest('android'), 'Android')}.</p>`)}
${fix('uyari', 'Kurarken uyarı çıkıyor, devam edemiyorum', '<p>Hangi pencerede neye basacağınızı resimlerle gösterdik: <a href="/windows/#kurulum">Windows adımları</a>, <a href="/android/#kurulum">Android adımları</a>. Samsung telefonlarda Otomatik Engelleyici, Windows 11’de Akıllı Uygulama Denetimi kurulumu tümden durdurabilir; ikisi de o sayfalarda, <b>Takıldınız mı?</b> bölümünde.</p>')}
<h2 id="discord">Discord belirtileri</h2>
${fix('guncelleme-ekrani', '“Checking for updates” ekranında kalıyor', '<p>Discord açılırken güncelleme sunucusuna ulaşamıyordur. Discord’dan tamamen çıkın, önce DPI Bypass’ı açıp korumanın devreye girmesini bekleyin, sonra Discord’u açın. Bilgisayar açılışında Discord daha önce başlıyorsa DPI Bypass’ta <b>Windows açılışında başlat</b> ve <b>Uygulama açılınca korumayı da aç</b> ayarlarını açın.</p>')}
${fix('resimler', 'Yazılar geliyor, resimler ya da profil fotoğrafları gelmiyor', '<p>Resimler ayrı adreslerden yüklenir. Windows’ta <b>Neler korunsun</b> sayfasında “Yalnızca Discord” ya da önerilen seçenek açık olsun; ikisi de bu adresleri kapsar. Android’de kapsam “Seçili” ise listede Discord’un işaretli olduğunu kontrol edin. Tarayıcıda oluyorsa QUIC engellemesini açın.</p>')}
${fix('ses', 'Sesli kanalda “RTC Bağlanıyor” yazısı geçmiyor', '<p>Ses, yazışmadan ayrı bir yoldan (UDP) gider. DPI Bypass’ın Windows ve Linux sürümleri bu yola dokunmaz. Aynı kanala mobil veriyle girmeyi deneyin: orada çalışıyorsa sorun evdeki ağın UDP trafiğini kısıtlamasıdır. Modemi yeniden başlatmak ve kanalın ses bölgesini değiştirmek işe yarayabilir. Yalnızca ses kapalı kalıyorsa ses için VPN gerekebilir.</p>')}
<h2 id="windows">Windows</h2>
${fix('engel-suruyor', 'Durum “engel sürüyor” diyor', '<p><b>Yöntem → Yeniden tara</b> deyin. Bu tarama bütün yöntemleri dener. Sonuç değişmezse <b>Ayarlar</b>’dan DNS seçeneğini ya da <b>Neler korunsun</b> sayfasından kapsamı değiştirip yeniden deneyin.</p>')}
${fix('tarayicida', 'Uygulamada açılıyor, tarayıcıda açılmıyor', '<p>Kapsamı <b>Engelli siteler ve tarayıcıdaki her site</b> yapın ve <b>QUIC’i engelle</b> ayarını açık bırakın. Tarayıcıyı kapatıp açın.</p>')}
${fix('pencere-yok', 'Program açık ama pencere görünmüyor', '<p>Simge saatin yanındaki <b>^</b> okunun altındadır. Kısayola yeniden tıklamak da çalışan pencereyi öne getirir.</p>')}
${fix('surucu', '“Paket sürücüsü engelleniyor” uyarısı', '<p>Antivirüsünüz ya da bir oyunun hile koruması WinDivert sürücüsünü engelliyordur. Oyunu kapatıp yeniden deneyin. Antivirüste istisna eklemeden önce <a href="/guvenli-mi/#dogrulama">dosyanın gerçek olduğunu doğrulayın</a>.</p>')}
${fix('dns-bozuk', 'Uygulamayı kapattım, internet gitti', `<p>DNS ayarı eski hâline dönmemiş olabilir. DPI Bypass’ı bir kez açıp kapatın. Düzelmezse PowerShell’i yönetici olarak açıp şunu çalıştırın:</p>${code('& "$env:ProgramFiles\\DPI Bypass\\DpiBypass.exe" restore-dns')}`)}
<h2 id="android">Android</h2>
${fix('baglanmiyor', 'Bağlanmıyor', '<p>Başka bir VPN uygulaması açıksa kapatın ve VPN iznini yeniden verin. Android aynı anda tek bir VPN bağlantısına izin verir.</p>')}
${fix('bagli-acilmiyor', 'Koruma açık yazıyor ama uygulama açılmıyor', '<p><b>Uygulamalar</b> sekmesinde o uygulamanın kapsama girdiğini kontrol edin. Sonra <b>Ayarlar → Bir sorun mu var? → Şimdi denetle</b> deyin; ekran sorunun ağda mı, DNS’te mi, yöntemde mi olduğunu söyler.</p>')}
${fix('takilan-siteler', 'Bazı siteler açılırken takılıyor', '<p><b>Ayarlar → QUIC’i kapat</b> seçeneğini açın. Tarayıcı ve uygulamalar bölünebilen bağlantı türüne geçer.</p>')}
${fix('arka-plan', 'Bir süre sonra kendi kendine kapanıyor', '<p>Telefon pil tasarrufu için uygulamayı durduruyordur. <b>Ayarlar → Arka planda kesintisiz çalışsın</b> seçeneğinden pil kısıtını kaldırın. Samsung’da ayrıca pil ayarlarındaki arka plan kullanım limitlerine bakın.</p>')}
<h2 id="linux">Linux</h2>
${fix('erisim-reddedildi', '“Erişim reddedildi” hatası', `<p>Neden, bu komutun çıktısında yazar:</p>${code('dpi-bypass doctor')}<p>Çoğunlukla kullanıcınızın <code>dpi-bypass</code> grubuna yeni eklenmiş olmasındandır. Uygulamayı yeniden açmak yeterli olur, olmazsa oturumu kapatıp açın.</p>`)}
${fix('servis', 'Servis çalışmıyor', `${code('sudo systemctl restart dpi-bypass\ndpi-bypass status')}<p>Yine durursa <code>dpi-bypass logs -f</code> çıktısındaki son satırlara bakın.</p>`)}
${fix('listede-yok', 'Site listede yok', '<p><b>Siteler</b> sayfasından ekleyin. Bütün siteleri kapsamak için <code>dpi-bypass set mode=all</code> kullanın.</p>')}
<h2 id="olmadi">Hiçbiri olmadıysa</h2>
<p>Engelin türü de sorun olabilir: site IP adresiyle kapatıldıysa DPI araçları açamaz, <a href="/dpi-nedir/#katmanlar">VPN gerekir</a>. Bunu, aynı siteyi başka bir hatta (örneğin mobil veride) deneyerek ayırt edebilirsiniz.</p>
<p>Hata olduğunu düşünüyorsanız şu bilgilerle bildirin: cihazınız ve sürümü, internet sağlayıcınız, Wi-Fi mi mobil veri mi olduğu ve ekrandaki yazı. Parola ya da kişisel bilgi eklemeyin.</p>
<ul><li>${ext(`${repo.windows}/issues`, 'Windows sorunları')}</li><li>${ext(`${repo.android}/issues`, 'Android sorunları')}</li><li>${ext(`${repo.linux}/issues`, 'Linux sorunları')}</li></ul>`,
  next: [['/discord/', 'Discord’a VPN’siz giriş', 'Kurulum adımlarını baştan kontrol edin.'], ['/dpi-nedir/', 'DPI nedir?', 'Hangi engel türüyle karşı karşıya olduğunuzu anlayın.']]
};

export const safe = {
  route: '/guvenli-mi/', article: true, crumb: 'Güvenlik', published, updated,
  title: 'DPI Bypass güvenli mi, virüs mü, yasal mı?',
  description: 'DPI Bypass hangi izinleri neden ister, Windows neden “bilinmeyen yayımcı” der, dosya nasıl doğrulanır, veriler nereye gider, kullanmak yasal mı, nasıl kaldırılır?',
  h1: 'DPI Bypass güvenli mi, yasal mı?', card: 'DPI Bypass güvenli mi, yasal mı?',
  lead: '<p>DPI Bypass’ın kodu herkese açıktır, hesap istemez ve trafiğiniz geliştiricinin bir sunucusundan geçmez. Yine de ağ paketlerine dokunan her program geniş izin ister. Neyi neden istediğini, nasıl doğrulayacağınızı ve nasıl geri alacağınızı burada bulursunuz.</p>',
  body: `
<h2 id="izinler">Hangi izinleri istiyor?</h2>
${table('Sürümlere göre izinler', ['Sürüm', 'İzin', 'Neden?'], [
  ['Windows', 'Yönetici onayı', 'Ağ paketlerini işleyen WinDivert sürücüsünü yüklemek ve DNS ayarını değiştirmek için.'],
  ['Android', 'VPN bağlantısı', 'Telefonun içinde bir tünel açmak için. Uzak sunucu yoktur.'],
  ['Android', 'Bildirim', 'Bağlantı durumunu göstermek ve bildirimden kapatabilmek için.'],
  ['Linux', 'sudo', 'Servisi kurmak ve ağ kurallarını yazmak için.']
])}
<h2 id="yayimci">Windows neden “bilinmeyen yayımcı” diyor?</h2>
<p>Windows bu uyarıyı, dijital imzası olmayan her programda gösterir. DPI Bypass’ın Windows dosyaları henüz imzalı değil. Uyarı dosyanın zararlı olduğunu söylemez, güvenli olduğunu da söylemez. Bu yüzden dosyayı yalnızca ${ext(latest('windows'), 'projenin sürüm sayfasından')} indirin ve doğrulayın.</p>
<h2 id="dogrulama">İndirdiğiniz dosyayı doğrulama (Windows)</h2>
<ol class="steps"><li><h3>Özeti hesaplayın</h3><p>PowerShell’i açın ve çalıştırın:</p>${code('Get-FileHash "$env:USERPROFILE\\Downloads\\DpiBypass-Setup-*.exe" -Algorithm SHA256')}</li>
<li><h3>Yayımlanan özete bakın</h3><p>Aynı sürüm sayfasındaki <b>SHA256SUMS.txt</b> dosyasını açın.</p></li>
<li><h3>Karşılaştırın</h3><p>İki değer aynıysa dosya yayımlanan dosyadır. Büyük küçük harf farkı önemli değildir. Farklıysa dosyayı silin.</p></li></ol>
<h2 id="antivirus">Antivirüs uyarı verirse</h2>
<p>WinDivert meşru ve açık kaynak bir sürücüdür, ama ağ paketlerini değiştirebildiği için bazı antivirüsler onu “riskli araç” sayar. Uyarıyı görmezden gelmeyin: önce yukarıdaki doğrulamayı yapın. Özetler aynıysa ve programa güveniyorsanız istisna ekleyebilirsiniz.</p>
<h2 id="veriler">Hangi bilgiler nereye gidiyor?</h2>
<p>Windows sürümünde hesap, reklam ve kullanım takibi yoktur. Çalışmak için bağlandığı yerler şunlardır:</p>
${table('Windows sürümünün bağlandığı hizmetler', ['Hizmet', 'Ne zaman?'], [
  ['Cloudflare, Google, Quad9', 'Koruma açıkken şifreli DNS sorguları için.'],
  ['Discord ve korunan siteler', 'Yöntemin çalışıp çalışmadığını denemek için.'],
  ['Team Cymru', 'Hangi operatörde olduğunuzu bulmak için, DNS üzerinden.'],
  ['GitHub', 'Yeni sürüm denetimi için. Ayarlar’dan kapatılabilir.']
])}
<p>Android sürümü yeni sürüm denetimini yalnızca GitHub’a yapar. DNS sorgularınız, seçtiğiniz DNS sağlayıcısına gider.</p>
<h2 id="oyunlar">Oyunların hile korumaları</h2>
<p>Windows sürümü oyun dosyalarına dokunmaz. Yine de bazı hile korumaları WinDivert sürücüsü yüklüyken oyunu açmayabilir ya da sürücüyü engelleyebilir. Hangi oyunun nasıl davranacağını bilemeyiz ve ceza almayacağınızı garanti edemeyiz. Oynarken DPI Bypass’tan tamamen çıkmak en temkinli yoldur.</p>
<h2 id="yasal">Kullanmak yasal mı?</h2>
<p>Bu bölüm genel bilgidir, hukuki görüş değildir.</p>
<p>Erişim engelini düzenleyen 5651 sayılı Kanun, engeli uygulama görevini internet sağlayıcılarına verir. Avukatların 2026 sonunda güncellediği iki yazıya göre (${ext('https://ayboga.av.tr/vpn-kullanma-cezasi-sucmu/', '4 Aralık 2026')}, ${ext('https://kadimhukuk.com.tr/makale/vpn-kullanmak-yasak-mi-cezasi-nedir/', '30 Ekim 2026')}) VPN kullanmak tek başına suç değildir ve bireysel kullanıcıya ceza öngören bir hüküm yoktur. İki yazı da DPI araçlarını ayrıca ele almıyor.</p>
<p>Sitede yaptıklarınızdan her zaman siz sorumlusunuz. Okul ya da iş yeri ağında o kurumun kuralları da geçerlidir. Mevzuat değişebilir; durumunuz önemliyse bir avukata danışın.</p>
<h2 id="kaldirma">Nasıl kaldırılır?</h2>
<ul><li><b>Windows:</b> Ayarlar → Uygulamalar → DPI Bypass → Kaldır. DNS ve ağ kartı ayarları eski hâline döner, sürücü kaldırılır.</li><li><b>Android:</b> Uygulamayı her uygulama gibi silin. VPN izni de birlikte gider.</li><li><b>Linux:</b> <a href="/linux/#guncelleme">Kaldırma komutunu</a> çalıştırın. Ağ kuralları geri alınır.</li></ul>`,
  next: [['/windows/', 'DPI Bypass Windows', 'İndirme ve kurulum.'], ['/dpi-nedir/', 'DPI nedir?', 'Uygulamanın paketlere tam olarak ne yaptığı.']]
};

// Kaynak: DPI-Bypass-Windows README, "Akıllı kuyruk → Ölçülen". Eksen 0-400 ms.
const bar = (label, a, b, cls) => `<tr class="${cls}"><th scope="row">${label}</th><td><span class="rng"><i style="left:${a / 4}%;width:${Math.max((b - a) / 4, 1.2)}%"></i></span><b>${a}-${b} ms</b></td></tr>`;
export const ping = {
  route: '/ping-dusurme/', article: true, crumb: 'Ping düşürme', published, updated,
  title: 'Ping düşürme programı: ne işe yarar, ne yaramaz?',
  description: 'Ping nasıl düşürülür? Hat doluyken yükselen ping’in nedeni, evde ölçme yolu, ücretsiz ayarlar ve DPI Bypass’ın Ping düşürme özelliğinin ölçülmüş sonuçları.',
  h1: 'Ping düşürme: ne işe yarar, ne yaramaz?', card: 'Ping düşürme: ne işe yarar, ne yaramaz?',
  lead: '<p>Hattınız boşken ping’i sunucunun uzaklığı belirler ve bunu hiçbir program düşüremez. Düşürülebilen şey, evde biri indirme ya da yükleme yaparken modemde biriken sıradır. Oyunda aniden gelen “lag” çoğunlukla budur.</p>',
  body: `
<h2 id="olcun">Önce sizde hangisi var, ölçün</h2>
<ol class="steps"><li><h3>Hat boşken ölçün</h3><p>İndirmeleri durdurun. Windows’ta Komut İstemi’ni açıp çalıştırın:</p>${code('ping 1.1.1.1 -t')}</li>
<li><h3>Hat doluyken ölçün</h3><p>Aynı pencere açıkken büyük bir dosya indirin ya da buluta bir şey yükleyin.</p></li>
<li><h3>Karşılaştırın</h3><p>Sayı 15 ms’den 150 ms’ye fırlıyorsa sorun sıradır ve düzeltilebilir. Hep aynı ve yüksekse sorun uzaklık ya da operatörün yoludur; ayarla düzelmez.</p></li></ol>
<h2 id="neden">Neden oluyor?</h2>
<p>Bir indirme hattı doldurduğunda modem gelen her paketi tek sıraya dizer. Oyun paketiniz de o sıranın sonuna girer ve genelde 100 ile 300 ms bekler. Bunun teknik adı <em>bufferbloat</em>’tır.</p>
<h2 id="dpi-bypass">DPI Bypass ne yapıyor?</h2>
<p><b>Ping düşürme</b> açıkken uygulama, büyük aktarımların paketlerini modemde değil bilgisayarınızda bekletir. Az konuşan bağlantılar (oyun, sesli görüşme) öne geçer. Hat boşken hiçbir şey yapmaz.</p>
<figure class="chart"><table><caption>Hat doluyken ping, daha kısa olan daha iyi</caption><tbody>${bar('Yükleme sürerken, kapalı', 371, 396, 'off')}${bar('Yükleme sürerken, açık', 9, 16, 'on')}${bar('İndirme sürerken, kapalı', 50, 65, 'off')}${bar('İndirme sürerken, açık', 18, 22, 'on')}</tbody></table>
<figcaption>Windows sürümü, 20/5 Mbit/s’lik bir modem taklidinin arkasında dört ölçüm. Hat boşken ping 3-12 ms idi. Gerçek bir operatör hattında henüz ölçülmedi. Kaynak: ${ext(`${repo.windows}#akıllı-kuyruk`, 'projenin ölçüm notları')}.</figcaption></figure>
<p>Bu ölçümlerde indirme hızının %99’u, yükleme hızının en az %94’ü korundu. Çok hızlı hatlarda (200 Mbit/s ve üstü) sıra zaten kısa olduğu için kazanç az olur.</p>
<h3>Nasıl açılır?</h3>
<ul><li><b>Windows:</b> Ayarlar → Ping düşürme.</li><li><b>Android:</b> Ayarlar → Bir sorun mu var? → Düşük ping.</li><li><b>Linux:</b> Ayarlar’dan ya da <code>dpi-bypass latency on</code> komutuyla. Linux sürümü önce ölçer, kazanç bulamazsa hiçbir ayarı değiştirmez.</li></ul>
<h2 id="bedava">Program kurmadan yapabilecekleriniz</h2>
<ul><li><b>Kablo takın.</b> Wi-Fi’daki dalgalanmanın çoğu gider.</li><li><b>Oyunun sunucu bölgesini kontrol edin.</b> Size en yakın bölgeyi seçin, uzak bölge ping’i doğrudan yükseltir.</li><li><b>Güncellemeleri sınırlayın.</b> Steam ve Epic’te oyun sırasında indirmeyi kapatın ya da hız sınırı koyun.</li><li><b>Modeminizde SQM ya da “akıllı kuyruk” varsa açın.</b> Evdeki bütün cihazları kapsadığı için bir programdan daha iyidir.</li></ul>
<h2 id="yalan">Neye inanmamalı?</h2>
<p>“Ping’i 80’den 20’ye düşürür” diyen program, hattın boş olduğu durumda bunu yapamaz. Oyun sunucusu 2.000 km uzaktaysa paketin gidip gelmesi için geçen süre fizikle sınırlıdır. Kayıt defteri (regedit) ayarları ve “DNS değiştir, ping düşsün” önerileri de oyundaki ping’i değiştirmez; DNS yalnızca bağlanmadan önce kullanılır.</p>
<h2 id="sorular">Sık sorulanlar</h2>
${faq([
  ['VPN ping düşürür mü?', '<p>Çoğunlukla artırır, çünkü yolu uzatır. Operatörünüz sunucuya kötü bir yoldan gidiyorsa istisna olarak düşürebilir.</p>'],
  ['Evdeki başka biri indiriyorsa işe yarar mı?', '<p>Hayır. DPI Bypass yalnızca kurulu olduğu cihazın trafiğini yönetir. Uygulama bunu fark ederse kendini kapatır ve nedenini yazar.</p>'],
  ['İnternetimi yavaşlatır mı?', '<p>Hat doluyken büyük aktarımları biraz yavaşlatır. Hat boşken etkisi yoktur.</p>']
])}`,
  next: [['/windows/', 'DPI Bypass Windows', 'Ping düşürme, uygulamanın içinde ücretsiz gelir.'], ['/sorun-giderme/', 'Sorun giderme', 'Bağlantı açılıyor ama düzgün çalışmıyorsa.']]
};
