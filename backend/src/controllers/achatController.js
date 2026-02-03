const { db, query, run } = require('../config/database');

// Ajouter un nouvel achat
exports.ajouterAchat = async (req, res) => {
  try {
    const { nom, prix, utilisateurId } = req.body;

    // Validation des entrées
    if (!nom || !prix || !utilisateurId) {
      return res.status(400).json({ error: 'Le nom, le prix et l\'utilisateur sont requis' });
    }

    if (isNaN(prix) || prix <= 0) {
      return res.status(400).json({ error: 'Le prix doit être un nombre positif' });
    }

    // Démarrer une transaction
    await run('BEGIN TRANSACTION');

    try {
      // Vérifier si le produit existe déjà
      let produit = await query('SELECT id FROM produits WHERE nom = ?', [nom]);
      let produitId;

      if (produit.length === 0) {
        // Créer un nouveau produit s'il n'existe pas
        const result = await run('INSERT INTO produits (nom) VALUES (?)', [nom]);
        produitId = result.id;
      } else {
        produitId = produit[0].id;
      }

      // Enregistrer l'achat
      const achat = await run(
        'INSERT INTO achats (produit_id, prix, utilisateur_id) VALUES (?, ?, ?)',
        [produitId, prix, utilisateurId]
      );

      // Valider la transaction
      await run('COMMIT');

      // Récupérer les détails complets de l'achat
      const achatComplet = await query(
        `SELECT a.id, p.nom as produit, a.prix, a.date_achat 
         FROM achats a
         JOIN produits p ON a.produit_id = p.id
         WHERE a.id = ?`,
        [achat.lastID]
      );

      res.status(201).json(achatComplet[0]);
    } catch (err) {
      // Annuler la transaction en cas d'erreur
      await run('ROLLBACK');
      throw err;
    }
  } catch (error) {
    console.error('Erreur lors de l\'ajout de l\'achat:', error);
    res.status(500).json({ error: 'Erreur lors de l\'ajout de l\'achat' });
  }
};

// Récupérer l'historique des achats
exports.getHistorique = async (req, res) => {
  try {
    const utilisateurId = req.query.utilisateurId;
    let achats;
    if (utilisateurId) {
      achats = await query(
        `SELECT a.id, p.nom as produit, a.prix, a.date_achat 
         FROM achats a
         JOIN produits p ON a.produit_id = p.id
         WHERE a.utilisateur_id = ?
         ORDER BY a.date_achat DESC, a.created_at DESC`,
        [utilisateurId]
      );
    } else {
      achats = await query(
        `SELECT a.id, p.nom as produit, a.prix, a.date_achat 
         FROM achats a
         JOIN produits p ON a.produit_id = p.id
         ORDER BY a.date_achat DESC, a.created_at DESC`
      );
    }
    res.json(achats);
  } catch (error) {
    console.error('Erreur lors de la récupération de l\'historique:', error);
    res.status(500).json({ error: 'Erreur lors de la récupération de l\'historique' });
  }
};
