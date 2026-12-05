FROM node:24-alpine AS build
WORKDIR /app
COPY index.html site.css contact.js favicon.ico ./
COPY scripts/build.mjs scripts/build.mjs
COPY assets/ assets/
RUN node scripts/build.mjs && chmod -R a+rX dist

FROM nginx:stable-alpine
COPY --from=build /app/dist/ /usr/share/nginx/html/
