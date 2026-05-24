# EP2 Frontend

Repositorio para la capa pública de presentación de la EP2.

## Contenido

- `front_despacho/`: aplicación React/Vite.
- `front_despacho/Dockerfile`: build multi-stage Node + Nginx.
- `front_despacho/nginx.conf`: sirve React y enruta `/api` al backend privado.
- `docker-compose.frontend.yml`: levanta frontend con build local.
- `docker-compose.frontend.prod.yml`: compose preparado para usar imagen desde Docker Hub.

## IPs usadas

- Frontend público: `34.238.83.126`
- Frontend privado: `10.0.1.108`
- Backend privado: `10.0.2.128`

## Proxy Nginx

El Nginx del frontend enruta:

```text
/api/v1/ventas    -> http://10.0.2.128:8080/api/v1/ventas
/api/v1/despachos -> http://10.0.2.128:8081/api/v1/despachos
```

## Levantar en EC2 Frontend

```bash
cd /opt/ep2/frontend
docker compose -f docker-compose.frontend.yml up -d --build
docker ps
```

Validar desde navegador:

```text
http://34.238.83.126
```

Validar desde EC2 Frontend:

```bash
curl http://localhost
curl http://localhost/api/v1/ventas
curl http://localhost/api/v1/despachos
```

## Nota de seguridad

No subir `.pem`, `.env` reales, `node_modules/` ni `dist/`.
