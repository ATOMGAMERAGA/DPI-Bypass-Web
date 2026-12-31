// Uygulamaların yayındaki sürümlerinden alınmış ekran görüntüleri. Çizim ya da temsilî ekran yoktur.
// Dosyalar public/assets/img/uygulama/ içinde; "-koyu" olanlar koyu temada, "-800" olanlar küçük ekranda kullanılır.
export const pictures = {
  windowsButton: { src: 'windows-dugme', w: 1020, h: 322, dark: true, alt: 'Programın ana ekranı: yeşil büyük düğme ve yanında Koruma açık yazısı.' },
  windowsOn: { src: 'windows-acik', w: 1598, h: 969, small: 800, dark: true, alt: 'DPI Bypass Windows programının Durum sayfası. Ortada yeşil büyük düğme, yanında Koruma açık yazısı var.' },
  windowsScope: { src: 'windows-kapsam', w: 1598, h: 969, small: 800, dark: true, alt: 'Neler korunsun sayfası. Dört seçenek: Yalnızca Discord, Discord ve engelli siteler, Engelli siteler ve tarayıcıdaki her site, Tüm sistem.' },
  windowsSetup: { src: 'windows-kur', w: 758, h: 468, ring: [51.7, 70, 43, 13.9], alt: 'DPI Bypass kurulum penceresi. İki kutu işaretli gelir, altındaki mavi Kur düğmesi halka içinde.' },
  windowsDone: { src: 'windows-bitti', w: 758, h: 468, ring: [51.7, 70, 28.2, 13.9], alt: 'Kurulum bitince görünen pencere: Her şey hazır yazısı ve halka içinde mavi Uygulamayı aç düğmesi.' },
  chromeDone: { src: 'chrome-indi', w: 620, h: 180, ring: [2.2, 29.5, 80.6, 66], alt: 'Chrome’un sağ üst köşesi: DpiBypass-Setup dosyası, altında Bitti yazıyor. Dosya halka içinde.' },
  edgeMore: { src: 'edge-1', w: 660, h: 350, ring: [71.2, 42.9, 8.5, 13.7], alt: 'Edge’in İndirmeler penceresinde dosya uyarısı. Sağındaki üç nokta düğmesi halka içinde.' },
  edgeKeep: { src: 'edge-2', w: 660, h: 350, ring: [42.6, 54.3, 22, 12.6], alt: 'Üç nokta menüsü. Sakla yazısı halka içinde.' },
  edgeArrow: { src: 'edge-3', w: 660, h: 350, ring: [68.8, 57.5, 8.4, 16], alt: 'Edge’in ikinci sorusu. Sil yazısının yanındaki ok halka içinde.' },
  edgeKeepAnyway: { src: 'edge-4', w: 660, h: 350, ring: [57.9, 72.6, 24.7, 15], alt: 'Okun açtığı menü. Yine de sakla yazısı halka içinde.' },
  edgeOpen: { src: 'edge-5', w: 660, h: 350, ring: [7.6, 33.5, 17.5, 15], alt: 'Edge’in İndirmeler penceresinde dosya. Altındaki Dosya aç yazısı halka içinde.' },
  windowsWarning: { src: 'windows-uyari', w: 798, h: 746, ring: [2.2, 22.8, 15.6, 6.4], alt: 'Windows’un mavi uyarı penceresi. Açıklamanın altındaki Ek bilgi bağlantısı halka içinde.' },
  windowsRun: { src: 'windows-uyari-2', w: 798, h: 746, ring: [51.7, 86.8, 22.9, 9.4], alt: 'Ek bilgiye basınca pencerenin altında çıkan Yine de çalıştır düğmesi halka içinde.' },
  androidKeep: { src: 'android-indir', w: 800, h: 489, ring: [71, 62, 25.5, 16], alt: 'Chrome’un sorusu: Dosya zararlı olabilir. Yine de indir yazısı halka içinde.' },
  androidOpen: { src: 'android-indi', w: 800, h: 415, ring: [79.5, 55, 12, 18.5], alt: 'Chrome’da Dosya indirildi bildirimi. Sağındaki Aç yazısı halka içinde.' },
  androidSettings: { src: 'android-ayarlar', w: 800, h: 533, ring: [74, 67, 17, 15], alt: 'Android’in izin sorusu. Ayarlar yazısı halka içinde.' },
  androidAllow: { src: 'android-izin', w: 800, h: 711, ring: [80, 75.7, 18.5, 16], alt: 'Bilinmeyen uygulamaları yükleme ekranı. Bu kaynaktan izin ver düğmesi halka içinde.' },
  androidInstall: { src: 'android-yukle', w: 800, h: 444, ring: [75, 66, 17, 18], alt: 'Android’in sorusu: Bu uygulamayı yüklemek istiyor musunuz? Yükle yazısı halka içinde.' },
  androidInstalled: { src: 'android-yuklendi', w: 800, h: 444, ring: [76, 66, 14, 18], alt: 'Uygulama yüklendi yazısı. Aç yazısı halka içinde.' },
  androidStart: { src: 'android-basla', w: 800, h: 948, ring: [10, 61.3, 80, 13], alt: 'Uygulamanın karşılama penceresi. Kuruluma başla düğmesi halka içinde.' },
  androidButton: { src: 'android-dugme', w: 800, h: 667, dark: true, alt: 'Uygulamanın ana ekranı: üzerinde Bağlan yazan büyük yuvarlak düğme, altında Koruma kapalı yazısı.' },
  androidVpn: { src: 'android-vpn', w: 800, h: 622, ring: [73, 77, 18, 14], alt: 'Android’in bağlantı isteği penceresi. Tamam yazısı halka içinde.' },
  androidScope: { src: 'android-kapsam', w: 800, h: 815, dark: true, alt: 'Uygulamalar sekmesi. Üstte üç seçenek: Tümü, Seçili ve Hariç. Tümü açık.' },
  androidOn: { src: 'android-acik', w: 800, h: 667, dark: true, alt: 'Bağlandıktan sonra ana ekran: büyük düğme yeşil, altında Koruma açık yazısı.' }
};
