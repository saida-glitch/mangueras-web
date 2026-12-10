# Despliegue en producción (VPS + Cloudflare Tunnel)

Arquitectura: visitante → Cloudflare (DNS, SSL, WAF, caché) → túnel saliente → `cloudflared` → `web` (nginx:8080).
El VPS no abre los puertos 80/443: UFW sigue permitiendo solo SSH.

## Primera vez
```bash
git clone https://github.com/saida-glitch/mangueras-web.git /opt/mangueras-web
cd /opt/mangueras-web
cp .env.example .env && chmod 600 .env   # pegar TUNNEL_TOKEN
docker compose up -d --build
docker compose ps
```

## Actualizar el sitio
```bash
cd /opt/mangueras-web && git pull && docker compose up -d --build
```

## En Cloudflare
- Túnel `mangueras-web` con rutas públicas `manguerasdesilicona.com` y `www.manguerasdesilicona.com` → `http://web:8080`.
- SSL/TLS: Full (strict), Always Use HTTPS, HSTS, TLS mínimo 1.2.
- Regla de redirección `www` → dominio raíz (301).
