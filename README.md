# Application de Gestion des Courses Familiales

Application web pour suivre les achats de la famille, avec statistiques et historique.

## Fonctionnalités

- Ajout d'achats avec nom, prix et date
- Consultation de l'historique des achats
- Affichage du produit le plus acheté
- Calcul du total des dépenses

## Technologies utilisées

- **Frontend**: React (avec Vite)
- **Backend**: Node.js avec Express
- **Base de données**: SQLite
- **Tests**: Jest

## Installation

### Prérequis

- Node.js (v16 ou supérieur)
- npm (v8 ou supérieur)

### Configuration

1. Cloner le dépôt
2. Installer les dépendances du backend :
   ```bash
   cd courses-familiales/backend
   npm install
   ```
3. Installer les dépendances du frontend :
   ```bash
   cd ../frontend
   npm install
   ```

## Démarrage

1. Démarrer le serveur backend :
   ```bash
   cd backend
   npm run dev
   ```

2. Démarrer l'application frontend (dans un autre terminal) :
   ```bash
   cd frontend
   npm run dev
   ```

3. Ouvrir http://localhost:5173 dans votre navigateur

## Tests

Pour exécuter les tests unitaires :

```bash
cd backend
npm test
```

## Structure du projet

```
courses-familiales/
├── backend/           # Code source du backend
│   ├── node_modules/
│   ├── server.js      # Point d'entrée du serveur
│   ├── package.json
│   └── ...
├── frontend/          # Code source du frontend React
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── ...
├── .gitignore
└── README.md
```

## Auteur

Votre nom

## Licence

Ce projet est sous licence MIT.
