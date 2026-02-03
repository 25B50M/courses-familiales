require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('./config/database');
const achatRoutes = require('./routes/achatRoutes');
const statistiquesRoutes = require('./routes/statistiquesRoutes');
const userRoutes = require('./routes/userRoutes');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/achats', achatRoutes);
app.use('/api/statistiques', statistiquesRoutes);
app.use('/api/users', userRoutes);

// Route de test
app.get('/', (req, res) => {
  res.json({ message: 'API de gestion des courses familiales' });
});

// Gestion des erreurs
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Quelque chose a mal tourné !' });
});

// Démarrer le serveur en mode développement
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
  });
}

// Export pour Vercel
module.exports = app;
