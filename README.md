# Pro Images Creative House

Static portfolio and booking website. The booking and contact forms open WhatsApp drafts for visitors to review and send.

## Deploy with Docker Compose

From the repository root, run:

```sh
docker compose up -d --build --wait
```

The site listens at http://127.0.0.1:8080 by default. On a server, point your HTTPS reverse proxy to that address. Set `PROIMAGES_PORT` to use a different host port or set `PROIMAGES_BIND_ADDRESS` to listen on a different host interface. Compose accepts these settings from the shell or a local `.env` file.

```sh
docker compose ps
docker compose logs web
```

Run the same `up` command after pulling an update to rebuild and replace the container.

## Build without Docker

Run `node scripts/build.mjs` to generate the static site in `dist/`.
