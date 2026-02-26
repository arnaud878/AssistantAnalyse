# ---------- STAGE 1 : Build React (Vite) ----------
FROM node:18-alpine AS builder

WORKDIR /app

# Copier les fichiers package.json
COPY package*.json ./

# Installer les dépendances
RUN npm install

# Copier tout le code
COPY . .

# Build du projet
RUN npm run build


# ---------- STAGE 2 : Serveur web avec NGINX ----------
FROM nginx:alpine

# Nettoyage des fichiers par défaut NGINX
RUN rm -rf /usr/share/nginx/html/*

# Copier le build provenant du stage builder
COPY --from=builder /app/dist /usr/share/nginx/html

# Exposer le port utilisé dans docker-compose (80)
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
