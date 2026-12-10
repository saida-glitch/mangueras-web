# Etapa 1: genera las páginas de referencia y el sitemap (igual que el workflow de Pages)
FROM node:20-alpine AS build
WORKDIR /src
COPY . .
RUN node herramientas/generar-sitio.cjs \
 && cp -a sitio /out \
 && find /out \( -name '*.md' -o -name '_*' \) -prune -exec rm -rf {} +

# Etapa 2: sirve el sitio estático con nginx sin privilegios
FROM nginxinc/nginx-unprivileged:1.27-alpine
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /out/ /usr/share/nginx/html/
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://127.0.0.1:8080/healthz || exit 1
