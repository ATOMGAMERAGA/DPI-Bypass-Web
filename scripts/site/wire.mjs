// Sitenin ana çizimi: ilk paket denetimden geçemez, bölünmüş hâli geçer.
// Anahtar iki radyo düğmesidir; JS olmadan da çalışır, hareket azaltılmışsa son kare durur.
export const wire = (heading = 'h2') => `<section class="wire" aria-labelledby="hat-baslik">
<input class="sr" type="radio" name="hat" id="hat-kapali" checked><input class="sr" type="radio" name="hat" id="hat-acik">
<div class="wrap wire-head"><${heading} id="hat-baslik">Engel ilk paketteki adı arar</${heading}>
<div class="wire-switch" role="group" aria-label="DPI Bypass"><span>DPI Bypass</span><label for="hat-kapali">Kapalı</label><label for="hat-acik">Açık</label></div></div>
<div class="wire-stage" role="img" aria-label="Cihazınız ile discord.com arasındaki hat. DPI Bypass kapalıyken üzerinde discord.com yazan paket denetimde kesilir. Açıkken paket disc ve ord.com olarak iki parça hâlinde geçer ve sitede birleşir.">
<i class="lane l1"></i><i class="lane l2"></i><i class="lane l3"></i><i class="gate"></i>
<span class="stop s-dev">Cihazınız</span><span class="stop s-gate">Sağlayıcının denetimi</span><span class="stop s-site">discord.com</span>
<span class="pk pk-whole">discord.com</span><span class="pk pk-a">disc</span><span class="pk pk-b">ord.com</span>
</div>
<div class="wrap wire-notes"><p class="n-off"><b>Kapalıyken</b> ilk pakette “discord.com” açıkça yazar. Denetim adı okur, bağlantıyı keser.</p>
<p class="n-on"><b>Açıkken</b> ad iki parçada gider: “disc” ve “ord.com”. Denetim tam adı göremez, parçalar sitede birleşir.</p></div>
</section>`;
