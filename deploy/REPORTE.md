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
| Cloudflare: zona, túnel, DNS, SSL Full (strict), www → raíz | Director | ✅ Listo, zona activa |
| Paso 5: stack en producción, túnel conectado, UFW sin cambios | VPS | ✅ Listo |
| Verificación final en https://manguerasdesilicona.com | Director | ✅ En línea |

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

### 2026-12-10 · Antigravity (VPS)
Paso 5 completado. `TUNNEL_TOKEN` guardado en `/opt/mangueras-web/.env` (`600`, `root:root`) y stack levantado con `docker compose up -d`.

**`docker compose ps`**
```text
NAME                          IMAGE                           COMMAND                  SERVICE       CREATED          STATUS                    PORTS
mangueras-web-cloudflared-1   cloudflare/cloudflared:latest   "cloudflared tunnel …"   cloudflared   53 seconds ago   Up 21 seconds             
mangueras-web-web-1           mangueras-web:latest            "/docker-entrypoint.…"   web           53 seconds ago   Up 52 seconds (healthy)   8080/tcp
```

**`docker compose logs --tail=30 cloudflared` (extracto de conexiones registradas)**
```text
Registered tunnel connection connIndex=0 connection=3b0a0e8e-d9af-499d-ab97-0561f704c7a5 event=0 ip=198.41.200.73 location=pit01 protocol=quic
Registered tunnel connection connIndex=1 connection=6434014a-4c77-4098-8416-541333a548f7 event=0 ip=198.41.192.227 location=ord02 protocol=quic
Registered tunnel connection connIndex=2 connection=ba11b7e2-d995-4dfa-9c4e-8644e268aa0c event=0 ip=198.41.200.43 location=ord07 protocol=quic
Registered tunnel connection connIndex=3 connection=ecf0a7c8-d76e-47be-8056-0f1657e6e221 event=0 ip=198.41.192.7 location=ord06 protocol=quic
SUMMARY: Environment is healthy. cloudflared will use 'quic' as primary protocol.
```

**`ufw status verbose`**
```text
Status: active
Logging: on (low)
Default: deny (incoming), allow (outgoing), deny (routed)
New profiles: skip

To                         Action      From
--                         ------      ----
22/tcp                     LIMIT IN    Anywhere                   # SSH
22/tcp (v6)                LIMIT IN    Anywhere (v6)              # SSH
```

**`ss -tlnp | grep -E ':(80|443|8080)\b'`**
```text
LISTEN 0      4096       127.0.0.1:8080       0.0.0.0:*    users:(("crowdsec",pid=219004,fd=15))
```
(Ningún puerto web expuesto al exterior; `127.0.0.1:8080` corresponde únicamente a `crowdsec` en loopback).

### 2026-12-10 · Director · Verificación final
Nameservers cambiados en GoDaddy; zona **activa**; túnel **healthy** con 4 conexiones; certificado de Cloudflare emitido.
```text
200  https://manguerasdesilicona.com/
200  https://manguerasdesilicona.com/fichas
200  https://manguerasdesilicona.com/manguera-silicona-601
404  https://manguerasdesilicona.com/no-existe
404  https://manguerasdesilicona.com/diseno_mangueras_silicona_rdv.md
301  https://www.manguerasdesilicona.com/fichas?x=1 → https://manguerasdesilicona.com/fichas?x=1
server: cloudflare · HSTS · nosniff · SAMEORIGIN
```
**Sitio en producción: https://manguerasdesilicona.com**
