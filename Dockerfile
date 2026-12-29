FROM nginx:alpine
COPY index.html /usr/share/nginx/html/index.html
COPY data/library /usr/share/nginx/html/data/library
COPY manifest.webmanifest sw.js /usr/share/nginx/html/
COPY icons /usr/share/nginx/html/icons
EXPOSE 80
