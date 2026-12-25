# Pro Images Creative House

Static portfolio and booking website. The booking and contact forms open WhatsApp drafts for visitors to review and send.

## Deploy with Docker Compose

From the repository root, run:

```sh
docker compose up -d --build --wait
```

Compose assigns a host port. Run `docker compose port web 80` to find it. Route HTTPS traffic to the web service on container port 80.

```sh
docker compose ps
docker compose logs web
```

Run the same `up` command after pulling an update to rebuild and replace the container.

## Build without Docker

Run `node scripts/build.mjs` to generate the static site in `dist/`.

## Gallery

Gallery photos are listed in gallery.html and served from assets/gallery/. For a verified public Instagram Reel, pair its cover with a gallery button using the video-tile class and data-instagram-reel set to the shortcode from the Reel URL. Update the accessible label and figure type. Test playback before publishing. The Instagram iframe loads only when selected and closes with the viewer.


## Site furniture and sharing

The shared footer links to the visitor sitemap and privacy notice. Nginx serves the custom 404 page with a 404 response for unknown paths. Social preview metadata uses the incoming public host and forwarded scheme in Docker, so it also works on preview domains. For a standalone static build with absolute sharing URLs, set `SITE_URL` to the public origin (e.g. `SITE_URL=https://your-domain.example node scripts/build.mjs`). Docker also accepts it as a build argument. Keep the reverse proxy's forwarded scheme and Host headers intact.

The existing `noindex, nofollow` setting remains in place for preview. Enable indexing and add the XML sitemap after the final public domain is confirmed.

## Public routes

The Docker/Nginx deployment serves `/home` and extensionless routes such as `/gallery` and `/bookings-contact`. The root path and old `.html` URLs permanently redirect to their clean routes (including query strings); all navigation uses the new paths. Source HTML filenames are unchanged. If deploying the static `dist/` output without Docker, configure equivalent route rewrites and redirects at the hosting layer.
