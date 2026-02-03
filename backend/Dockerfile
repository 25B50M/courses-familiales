FROM node:18-alpine

WORKDIR /app

# Copier les fichiers de dépendances
COPY package*.json ./

# Installer les dépendances
RUN npm install

# Copier le reste des fichiers du backend
COPY . .

# Construire l'application frontend (si nécessaire)
RUN cd ../frontend && \
    npm install && \
    npm run build && \
    mv dist ../backend/public

# Exposer le port 3001
EXPOSE 3001

# Commande de démarrage
CMD ["node", "src/server.js"]
