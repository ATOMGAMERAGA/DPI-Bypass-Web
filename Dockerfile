# DPI Bypass — indirme sitesi
# Statik site, nginx ile servis edilir. Dokploy için hazır.
FROM nginx:1.27-alpine

# Varsayılan yapılandırmayı kendi yapılandırmamızla değiştir
RUN rm -f /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d/site.conf

# /indir/windows ve /indir/android: en yeni sürümün dosyası. Betik kapsayıcı açılınca
# arka planda çalışır; GitHub'a ulaşamazsa sürüm sayfası adresi geçerli kalır.
COPY docker/son-surum/ /etc/nginx/son-surum/
COPY --chmod=755 docker/40-son-surum.sh /docker-entrypoint.d/40-son-surum.sh

# Yayınlanan her şey public/ içindedir; yeni sayfa için buraya satır eklemek gerekmez.
COPY public/ /usr/share/nginx/html/

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q --spider http://127.0.0.1/healthz || exit 1

CMD ["nginx", "-g", "daemon off;"]
