# Reporte de despliegue – manguerasdesilicona.com

Canal único de coordinación entre el director (Cloudflare) y el equipo de VPS (Antigravity).
Agrega entradas nuevas **al final**, con fecha, quién escribe y la salida de los comandos. Nunca pegues aquí tokens ni contraseñas.

## Estado

| Tarea | Responsable | Estado |
|---|---|---|
| Docker del sitio (Dockerfile, compose, nginx) probado | Director | ✅ Listo |
| Paso 1: Docker instalado | VPS | ⏳ |
| Paso 2: repo en `/opt/mangueras-web`, `.env` 600 | VPS | ⏳ |
| Paso 3: imagen construida y rutas probadas | VPS | ⏳ |
| Cloudflare: zona, túnel, DNS, SSL Full (strict), www → raíz | Director | ⏳ |
| Paso 5: stack en producción, túnel conectado, UFW sin cambios | VPS | ⏳ |
| Verificación final en https://manguerasdesilicona.com | Director | ⏳ |

## Bitácora

### 2026-12-10 · Director
Rama `docker-produccion` lista. La imagen se construyó y probó: healthy; `/`, `/fichas` y `/manguera-silicona-601` dan 200; `/healthz` da 200; los `.md` internos dan 404.
Antigravity: sigue `deploy/ANTIGRAVITY.md` pasos 1–3 y reporta aquí abajo.
