# Dokploy ile yayına alma

Kökte bir `Dockerfile` ve `nginx.conf` var. Dokploy imajı kendisi derler, Traefik de
alan adını ve HTTPS sertifikasını halleder. Alan adları
[Dokploy belgelerine](https://docs.dokploy.com/docs/core/github) göredir; panelinizin
sürümü eskiyse bazı menülerin yeri farklı olabilir.

## 1. GitHub'ı bağlayın

1. **Settings → Integrations → Git → Add provider → GitHub**. Eski sürümlerde bu sayfa
   **Settings → Git** altındadır.
2. **Create GitHub App** deyin ve GitHub'da uygulamayı oluşturun.
3. Dokploy'a dönünce **Install GitHub App** simgesine basın, `ATOMGAMERAGA/DPI-Bypass-Web`
   deposuna erişim verin.

GitHub zaten bağlıysa bu adımı atlayın.

## 2. Uygulamayı ekleyin

1. **Projects → Create Project**, ad: `dpi-bypass`.
2. Projenin içinde **Create Service → Application**, ad: `web`.
3. **General** sekmesinde kaynağı seçin:

   | Alan | Değer |
   | --- | --- |
   | Provider | `GitHub` |
   | Repository | `ATOMGAMERAGA/DPI-Bypass-Web` |
   | Branch | `main` |
   | Build Path | `/` |
   | Trigger Type | `On Push` |
   | Autodeploy | açık |

4. Aynı sekmede **Build Type** olarak **Dockerfile** seçin:

   | Alan | Değer |
   | --- | --- |
   | Docker File | `Dockerfile` |
   | Docker Context Path | `.` |
   | Docker Build Stage | boş |

5. **Save**, sonra **Deploy**.

**Docker File alanını boş bırakmayın.** Boşsa derleme
`failed to read dockerfile: open code: no such file or directory` hatasıyla durur.

## 3. Alan adını bağlayın

Önce DNS: alan adınız Dokploy sunucusunun IP adresine giden bir **A** kaydı ister.

```
Tip   Ad     Değer
A     dpi    <SUNUCU_IP>
```

Sonra servisin **Domains** sekmesinde **Add Domain**:

| Alan | Değer |
| --- | --- |
| Host | `dpi.atomland.xyz` |
| Path | `/` |
| Container Port | `80` |
| HTTPS | açık |
| Certificate | `Let's Encrypt` |

Cloudflare kullanıyorsanız sertifika gelene kadar bulut simgesini gri (DNS only) bırakın.

## 4. Denetleyin

```bash
curl -I https://dpi.atomland.xyz            # 200
curl    https://dpi.atomland.xyz/healthz    # ok
curl -I https://dpi.atomland.xyz/windows    # 301, location: /windows/
curl -I https://dpi.atomland.xyz/indir/windows   # 302, location: …/DpiBypass-Setup-….exe
```

Autodeploy açıksa `main` dalına gelen her değişiklik kendiliğinden yayınlanır.

## Sorun giderme

| Belirti | Çözüm |
| --- | --- |
| **Bağlantı hiç kurulmuyor** ya da `upstream connect error` | Servis çalışmıyor ya da bu alan adı hiçbir servise bağlı değil. **Deployments** son dağıtımı, **Domains** alan adını göstermeli. |
| **502 / Bad Gateway** | **Container Port** `80` değil. Düzeltip yeniden dağıtın. |
| **404, Traefik'in düz metin sayfası** | Domain kaydı eksik ya da Host yanlış yazılmış. |
| **Sertifika gelmiyor** | DNS kaydı henüz yayılmamış ya da Cloudflare proxy'si açık. Proxy'yi gri yapıp yeniden dağıtın. |
| **`failed to read dockerfile`** | **Docker File** alanına `Dockerfile` yazın. |
| **`/indir/windows` dosya yerine sürüm sayfasını açıyor** | Sunucu `api.github.com` adresine ulaşamıyor. Servisin günlüğünde `Son sürüm:` satırı olmalı; dağıtımdan sonra bir dakika bekleyin. |
| **Gönderdim, site değişmedi** | **Autodeploy** kapalı ya da **Branch** `main` değil. **Deploy** düğmesi elle de dağıtır. |

## Yayından sonra

```bash
node scripts/indexnow.mjs
```

Sayfaları Bing ve Yandex'e bildirir. Google için Search Console'a
`https://dpi.atomland.xyz/sitemap.xml` adresini bir kez eklemeniz yeterlidir.
