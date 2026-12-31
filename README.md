# DPI Bypass: resmî indirme sitesi

**[dpi.atomland.xyz](https://dpi.atomland.xyz)** · Windows, Android ve Linux için
ücretsiz, açık kaynak DPI Bypass uygulamaları.

HTML, CSS ve JavaScript'ten oluşan statik bir site. Yayına almak için Node, paket
kurulumu ya da derleme gerekmez; Docker yalnızca `public/` klasörünü sunar.

## Sayfalar

| Adres | Cevapladığı soru |
| --- | --- |
| `/` | DPI Bypass nedir, nereden indirilir? |
| `/windows/`, `/android/`, `/linux/` | Nasıl kurulur, neyi kapsar, nasıl kaldırılır? |
| `/discord/` | Discord'a VPN'siz nasıl girilir, yasak kalktı mı? |
| `/sorun-giderme/` | Discord ya da bir site neden hâlâ açılmıyor? |
| `/goodbyedpi-alternatifi/` | GoodbyeDPI, SplitWire, Zapret, ByeByeDPI, VPN: hangisi uygun? |
| `/dpi-nedir/` | DPI nedir, DNS değiştirmek neden yetmiyor? |
| `/guvenli-mi/` | Güvenli mi, yasal mı, dosya nasıl doğrulanır? |
| `/ping-dusurme/` | Ping düşürme ne işe yarar, ne yaramaz? |
| `/sinirsiz-paylasim/` | Vodafone Sınırsız Modu ne yapar, neyi riske atar? |

## Klasörler

| Yol | İçerik |
| --- | --- |
| `scripts/site/` | Sayfa metinleri (`home`, `apps`, `guides`) ve ortak şablon (`layout`) |
| `scripts/build-site.mjs` | Metinlerden HTML, 404, sitemap ve robots üretir |
| `docker/` | İndirme adreslerini güncel tutan betik ve ilk değerleri |
| `public/` | Yayınlanan her şey. HTML dosyaları üretilir, elle değiştirmeyin |
| `public/assets/` | CSS, JavaScript, yazı tipleri ve görseller |

## İçerik değiştirmek

1. `scripts/site/` içindeki metni düzenleyin. Bilgi değiştiyse o sayfanın `updated`
   tarihini de değiştirin; sitemap'e ve sayfadaki "Güncelleme" satırına bu tarih yazılır.
2. Üretin ve denetleyin:

   ```bash
   node scripts/build-site.mjs
   node --test tests/downloads.test.cjs
   python3 scripts/check-site.py
   ```

3. Üretilen `public/` dosyalarıyla birlikte `main` dalına gönderin.

Yerelde bakmak için `python3 -m http.server 4173 --directory public` çalıştırıp
`http://127.0.0.1:4173` adresini açın. İndirme adresleri yalnızca Docker imajında çalışır:
`docker build -t dpi-web . && docker run --rm -p 8080:80 dpi-web`.

Uygulama ekranları `public/assets/img/uygulama/` içindedir ve yayındaki sürümlerden
alınmıştır. Arayüz değişirse yenileyin; listesi `scripts/site/pictures.mjs` dosyasında.

CSS ve JavaScript adresleri içerik özeti taşır, bu yüzden değişiklik ziyaretçiye hemen
ulaşır. Yazı tipi dosyasını değiştirirseniz adını da değiştirin: sunucu onu bir yıl
önbellekte tutar.

Yeni sayfanın paylaşım görseli `scripts/render-images.mjs` ile üretilir. Bu araç
Chromium, `playwright-core` ve `sharp` ister; komutu dosyanın başında yazar.

## İndirmeler

- **Windows ve Android:** Düğmelerin adresi `/indir/windows` ve `/indir/android`.
  Sunucu bu adresleri en yeni kararlı sürümün dosyasına yönlendirir; JavaScript gerekmez.
  `docker/40-son-surum.sh` GitHub'a on dakikada bir sorar. GitHub'a hiç ulaşamazsa
  adresler sürüm sayfasını açar.
- Ana sayfadaki düğme cihazın sayfasını açar, indirme orada başlar. Böylece dosya inerken
  resimli kurulum adımları ekranda olur.
- **Linux:** Komut, resmî deponun `main/install.sh` betiğini kullanır.

Sürüm numarası sitede hiçbir yerde sabit değildir; yeni sürümde siteyi güncellemek gerekmez.

## Arama motorları

- [Google Search Console](https://search.google.com/search-console) ve
  [Bing Webmaster Tools](https://www.bing.com/webmasters) hesabına
  `https://dpi.atomland.xyz/sitemap.xml` adresini ekleyin. DuckDuckGo sonuçlarının
  büyük bölümünü Bing'den alır.
- Yayından sonra `node scripts/indexnow.mjs` değişen sayfaları Bing ve Yandex'e bildirir.
  Anahtarı `public/` içindeki 32 karakterlik `.txt` dosyasıdır; gizli değildir, silmeyin.
- "Discord yasağı kalktı mı" bölümünü durum değiştikçe güncelleyin. Eski bilgi hem
  ziyaretçiyi yanıltır hem sıralamayı düşürür.

Kimse arama sonuçlarında sıra garantisi veremez.

Sunucu kurulumu: [DOKPLOY.md](DOKPLOY.md).

Yazı tipleri: [Archivo](https://github.com/Omnibus-Type/Archivo) ve
[Red Hat Mono](https://github.com/RedHatOfficial/RedHatFont), SIL Open Font License.

Yapan: **Atom Gamer Arda A.G.A** · Lisans: [GPL-3.0](LICENSE).
