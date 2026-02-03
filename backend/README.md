# Backend - Gestion des courses familiales

Ce service fournit une API RESTful pour gérer les achats de la famille, avec des fonctionnalités pour ajouter des achats, consulter l'historique et obtenir des statistiques.

## Fonctionnalités

- Ajout d'achats avec nom, prix et date
- Consultation de l'historique des achats
- Statistiques : produit le plus acheté et total des dépenses
- Base de données SQLite pour un stockage persistant

## Installation

1. Assurez-vous d'avoir Node.js (v14 ou supérieur) installé
2. Clonez le dépôt
3. Installez les dépendances :
   ```bash
   npm install
   ```

## Configuration

Créez un fichier `.env` à la racine du projet avec les variables d'environnement suivantes :

```
PORT=3001
NODE_ENV=development
```

## Démarrage

En mode développement avec rechargement automatique :
```bash
npm run dev
```

En mode production :
```bash
npm start
```

## API Endpoints

### Ajouter un achat
```
POST /api/achats
```

**Body :**
```json
{
  "nom": "Pomme",
  "prix": 1.5
}
```

### Consulter l'historique des achats
```
GET /api/achats
```

### Obtenir le produit le plus acheté
```
GET /api/statistiques/top-produit
```

### Obtenir le total des dépenses
```
GET /api/statistiques/total-depenses
```

## Tests

Pour exécuter les tests :
```bash
npm test
```

## Structure du projet

```
backend/
├── src/
│   ├── config/         # Configuration de la base de données
│   ├── controllers/    # Contrôleurs pour gérer la logique métier
│   ├── models/         # Modèles de données (si nécessaire)
│   ├── routes/         # Définition des routes API
│   └── server.js       # Point d'entrée de l'application
├── test/               # Tests automatisés
├── .env.example        # Exemple de fichier d'environnement
└── package.json        # Dépendances et scripts
```

## Licence

MIT
