const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Connexion à la base de données SQLite
const db = new sqlite3.Database('./database.sqlite', (err) => {
  if (err) {
    console.error('Erreur de connexion à la base de données:', err.message);
  } else {
    console.log('Connecté à la base de données SQLite');
    initDatabase();
  }
});

// Initialisation de la base de données
function initDatabase() {
  db.serialize(() => {
    // Création des tables
    db.run(`CREATE TABLE IF NOT EXISTS produits (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nom TEXT NOT NULL UNIQUE
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS achats (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      produit_id INTEGER,
      prix REAL NOT NULL,
      date_achat DATE DEFAULT CURRENT_DATE,
      FOREIGN KEY (produit_id) REFERENCES produits (id)
    )`);
  });
}

// Routes API
app.get('/api/achats', (req, res) => {
  const query = `
    SELECT a.id, p.nom as produit, a.prix, a.date_achat 
    FROM achats a
    JOIN produits p ON a.produit_id = p.id
    ORDER BY a.date_achat DESC
  `;
  
  db.all(query, [], (err, rows) => {
    if (err) {
      res.status(400).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

app.post('/api/achats', (req, res) => {
  const { nom, prix } = req.body;
  
  if (!nom || !prix) {
    return res.status(400).json({ error: 'Le nom et le prix sont requis' });
  }

  // Démarrer une transaction
  db.serialize(() => {
    db.run('BEGIN TRANSACTION');
    
    // 1. Insérer ou récupérer le produit
    db.get('SELECT id FROM produits WHERE nom = ?', [nom], (err, existingProduct) => {
      if (err) {
        db.run('ROLLBACK');
        return res.status(500).json({ error: 'Erreur lors de la recherche du produit' });
      }
      
      const handleProductId = (productId) => {
        // 2. Insérer l'achat avec l'ID du produit
        db.run(
          'INSERT INTO achats (produit_id, prix) VALUES (?, ?)',
          [productId, prix],
          function(err) {
            if (err) {
              db.run('ROLLBACK');
              return res.status(400).json({ error: 'Erreur lors de l\'ajout de l\'achat' });
            }
            
            // 3. Valider la transaction
            db.run('COMMIT', (err) => {
              if (err) {
                console.error('Erreur lors du commit:', err);
                return res.status(500).json({ error: 'Erreur lors de la validation de la transaction' });
              }
              
              res.json({
                id: this.lastID,
                produit: nom,
                prix: parseFloat(prix),
                date_achat: new Date().toISOString().split('T')[0]
              });
            });
          }
        );
      };
      
      if (existingProduct) {
        // Le produit existe déjà, utiliser son ID
        handleProductId(existingProduct.id);
      } else {
        // Le produit n'existe pas, l'ajouter
        db.run('INSERT INTO produits (nom) VALUES (?)', [nom], function(err) {
          if (err) {
            db.run('ROLLBACK');
            return res.status(400).json({ error: 'Erreur lors de l\'ajout du produit' });
          }
          handleProductId(this.lastID);
        });
      }
    });
  });
});

app.get('/api/statistiques/top-produit', (req, res) => {
  const query = `
    SELECT p.nom, COUNT(*) as nombre_achats
    FROM achats a
    JOIN produits p ON a.produit_id = p.id
    GROUP BY p.nom
    ORDER BY nombre_achats DESC
    LIMIT 1
  `;
  
  db.get(query, [], (err, row) => {
    if (err) {
      return res.status(400).json({ error: err.message });
    }
    
    if (!row) {
      return res.json({ message: 'Aucun achat enregistré' });
    }
    
    res.json({
      produit: row.nom,
      nombreAchats: row.nombre_achats,
      message: `Le produit le plus acheté est ${row.nom} (${row.nombre_achats} fois)`
    });
  });
});

app.get('/api/statistiques/total-depenses', (req, res) => {
  const query = 'SELECT SUM(prix) as total FROM achats';
  
  db.get(query, [], (err, row) => {
    if (err) {
      return res.status(400).json({ error: err.message });
    }
    
    const total = row.total || 0;
    res.json({
      total: total,
      message: `Total des dépenses: ${total.toFixed(2)}€`
    });
  });
});

// Démarrer le serveur
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});

// Gestion des erreurs
process.on('uncaughtException', (err) => {
  console.error('Erreur non gérée:', err);  process.exit(1);
});

module.exports = app; // Pour les tests
