FROM nginx:alpine
COPY index.html /usr/share/nginx/html/index.html
COPY data/library /usr/share/nginx/html/data/library
EXPOSE 80
