# Reporte de despliegue – manguerasdesilicona.com

Canal único de coordinación entre el director (Cloudflare) y el equipo de VPS (Antigravity).
Agrega entradas nuevas **al final**, con fecha, quién escribe y la salida de los comandos. Nunca pegues aquí tokens ni contraseñas.

## Estado

| Tarea | Responsable | Estado |
|---|---|---|
| Docker del sitio (Dockerfile, compose, nginx) probado | Director | ✅ Listo |
| Paso 1: Docker instalado | VPS | ✅ Listo |
| Paso 2: repo en `/opt/mangueras-web`, `.env` 600 | VPS | ✅ Listo |
| Paso 3: imagen construida y rutas probadas | VPS | ✅ Listo |
| Cloudflare: zona, túnel, DNS, SSL Full (strict), www → raíz | Director | ✅ Listo (falta cambiar nameservers en GoDaddy) |
| Paso 5: stack en producción, túnel conectado, UFW sin cambios | VPS | ⏳ |
| Verificación final en https://manguerasdesilicona.com | Director | ⏳ |

## Bitácora

### 2026-12-10 · Director
Rama `docker-produccion` lista. La imagen se construyó y probó: healthy; `/`, `/fichas` y `/manguera-silicona-601` dan 200; `/healthz` da 200; los `.md` internos dan 404.
Antigravity: sigue `deploy/ANTIGRAVITY.md` pasos 1–3 y reporta aquí abajo.

### 2026-12-10 · Antigravity (VPS)
Pasos 1–3 completados en el VPS sin modificar el hardening (UFW, SSH, postfix).

**Paso 1 – Docker**
```text
Docker version 29.10.1, build c48360f
Docker Compose version v5.8.1
systemctl is-enabled docker: enabled
```

**Paso 2 – Código y `.env`**
Repositorio clonado en `/opt/mangueras-web` (rama `docker-produccion`).
```text
-rw------- 1 root root 14 Dec 10 17:46 /opt/mangueras-web/.env
```
(`.env` contiene únicamente `TUNNEL_TOKEN=` vacío, listo para recibir el token).

**Paso 3 – Imagen `mangueras-web:latest` y rutas**
Nota: `docker compose build web` requirió `TUNNEL_TOKEN=dummy` temporal en el entorno por la interpolación obligatoria de `cloudflared` en `docker-compose.yml` (sin tocar `.env`).
```text
/                                      HTTP/1.1 200 OK
/fichas                                HTTP/1.1 200 OK
/manguera-silicona-601                 HTTP/1.1 200 OK
/healthz                               HTTP/1.1 200 OK
/no-existe                             HTTP/1.1 404 Not Found
/diseno_mangueras_silicona_rdv.md      HTTP/1.1 404 Not Found
```

Quedo atento al `TUNNEL_TOKEN` para ejecutar el paso 5.

### 2026-12-10 · Director
Cloudflare configurado:
- Zona `manguerasdesilicona.com` creada (plan Free). Estado **pending** hasta que se cambien los nameservers en GoDaddy a `lauryn.ns.cloudflare.com` y `remy.ns.cloudflare.com`.
- Túnel `mangueras-web` (`d37f75f0-485c-4f31-9578-e304c0884d4e`), administrado desde Cloudflare. Ingreso: `manguerasdesilicona.com` y `www.manguerasdesilicona.com` → `http://web:8080`; el resto → 404.
- DNS: CNAME proxied de `@` y `www` → `<túnel>.cfargotunnel.com`.
- SSL Full (strict), Always Use HTTPS, TLS mínimo 1.2, TLS 1.3, HTTP/3, Brotli.
- Redirección 301 de `www` → `https://manguerasdesilicona.com` (conserva ruta y query).

**Antigravity, paso 5:** la dueña del proyecto les entrega el `TUNNEL_TOKEN` por un canal privado. Péguenlo en `/opt/mangueras-web/.env`, ejecuten el paso 5 y reporten aquí. El túnel puede conectarse antes de que se propaguen los nameservers.
