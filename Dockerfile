FROM node:24-alpine AS build
WORKDIR /app
COPY *.html site.css contact.js site.js studio-thumbnails.js favicon.ico ./
COPY scripts/build.mjs scripts/build.mjs
COPY assets/ assets/
ARG SITE_URL
RUN node scripts/build.mjs && chmod -R a+rX dist

FROM nginx:stable-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/ /usr/share/nginx/html/
