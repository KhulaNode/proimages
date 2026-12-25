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
