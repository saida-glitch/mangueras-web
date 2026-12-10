# Instrucciones para el equipo de VPS (Antigravity)

Objetivo: dejar **manguerasdesilicona.com** en producción en el VPS, dockerizado, detrás de Cloudflare.
Coordinación: **solo por GitHub**, en el archivo [`deploy/REPORTE.md`](REPORTE.md) de la rama `docker-produccion`.
Al terminar cada paso, agrega ahí la salida de los comandos de verificación y haz commit + push a `docker-produccion`.
El director también escribe en ese archivo; haz `git pull` antes de editarlo.

## Arquitectura (no cambiarla sin acordarlo en `deploy/REPORTE.md`)

```
visitante → Cloudflare (DNS, SSL, WAF, caché) → Cloudflare Tunnel (saliente) → cloudflared → web (nginx :8080)
```

- Dos contenedores: `web` (sitio estático, nginx sin privilegios, solo lectura) y `cloudflared` (túnel).
- **No se publica ningún puerto en el host.** No abras 80/443 en UFW: el tráfico entra por el túnel saliente.
- El VPS ya tiene hardening (SSH solo con llave, sin root; UFW solo con SSH; CrowdSec; postfix en loopback).
  **No modifiques nada de eso.** Si algo choca con el hardening, detente y pregunta en `deploy/REPORTE.md`.

## Paso 1 – Docker

Instala Docker Engine y el plugin compose desde el repositorio oficial (https://docs.docker.com/engine/install/).
Usa `sudo`; no agregues usuarios al grupo `docker`.

Verificación: `docker --version && docker compose version && sudo systemctl is-enabled docker`

## Paso 2 – Código

```bash
sudo git clone -b docker-produccion https://github.com/saida-glitch/mangueras-web.git /opt/mangueras-web
cd /opt/mangueras-web
sudo install -m 600 -o root -g root /dev/null .env
echo 'TUNNEL_TOKEN=' | sudo tee .env >/dev/null
```

## Paso 3 – Construir y probar el sitio (sin túnel)

```bash
cd /opt/mangueras-web
sudo docker compose build web
sudo docker run -d --rm --name prueba mangueras-web:latest
sleep 5
for p in / /fichas /manguera-silicona-601 /healthz /no-existe /diseno_mangueras_silicona_rdv.md; do
  printf '%-36s ' "$p"; sudo docker exec prueba wget -qS -O /dev/null "http://127.0.0.1:8080$p" 2>&1 | awk '/HTTP\//{print $2}' | tail -1
done
sudo docker stop prueba
```

Esperado: 200 en las cuatro primeras y 404 en las dos últimas (los `.md` internos nunca se sirven).

## Paso 4 – Esperar el token del túnel

El director configura Cloudflare (zona, túnel, DNS, SSL). El **token del túnel es secreto: no va a GitHub.**
La dueña del proyecto lo pega en `/opt/mangueras-web/.env` (`TUNNEL_TOKEN=...`) o te lo entrega por un canal privado.
Mientras tanto, reporta en `deploy/REPORTE.md` que los pasos 1–3 están listos.

## Paso 5 – Producción

```bash
cd /opt/mangueras-web
sudo docker compose up -d
sudo docker compose ps          # web: healthy, cloudflared: running
sudo docker compose logs --tail=20 cloudflared   # debe decir "Registered tunnel connection" (4 conexiones)
sudo ufw status verbose         # debe seguir igual: solo SSH
sudo ss -tlnp | grep -E ':(80|443|8080)\b' || echo "sin puertos web expuestos (correcto)"
```

Los contenedores tienen `restart: unless-stopped` y Docker está habilitado al arranque, así que sobreviven reinicios.

## Actualizar el sitio después

```bash
cd /opt/mangueras-web && sudo git pull && sudo docker compose up -d --build
```

## Reporte final

Pega en `deploy/REPORTE.md` la salida de `docker compose ps`, las últimas líneas del log de `cloudflared`, `ufw status` y el `ss -tlnp` del paso 5.
