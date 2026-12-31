# DPI Bypass — indirme sitesi
# Statik site, nginx ile servis edilir. Dokploy için hazır.
FROM nginx:1.27-alpine

# Varsayılan yapılandırmayı kendi yapılandırmamızla değiştir
RUN rm -f /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d/site.conf

# Yayınlanan her şey public/ içindedir; yeni sayfa için buraya satır eklemek gerekmez.
COPY public/ /usr/share/nginx/html/

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q --spider http://127.0.0.1/healthz || exit 1

CMD ["nginx", "-g", "daemon off;"]
