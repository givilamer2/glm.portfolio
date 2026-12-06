# The site is plain HTML/CSS/JS — nothing to build. Same nginx runtime
# contract as every other app: static files, GET /healthz, no backend.
FROM nginx:1.27-alpine AS runtime

COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY index.html cv.html /usr/share/nginx/html/
COPY assets /usr/share/nginx/html/assets

EXPOSE 8080
