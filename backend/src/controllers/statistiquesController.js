const { query } = require('../config/database');

// Récupérer le produit le plus acheté
exports.getTopProduit = async (req, res) => {
  try {
    const result = await query(
      `SELECT p.nom, COUNT(*) as nombre_achats
       FROM achats a
       JOIN produits p ON a.produit_id = p.id
       GROUP BY p.nom
       ORDER BY nombre_achats DESC, p.nom
       LIMIT 1`
    );

    if (result.length === 0) {
      return res.json({
        produit: null,
        nombreAchats: 0,
        message: 'Aucun achat enregistré'
      });
    }

    res.json({
      produit: result[0].nom,
      nombreAchats: result[0].nombre_achats,
      message: `Le produit le plus acheté est ${result[0].nom} (${result[0].nombre_achats} fois)`
    });
  } catch (error) {
    console.error('Erreur lors du calcul du top produit:', error);
    res.status(500).json({ error: 'Erreur lors du calcul du top produit' });
  }
};

// Calculer le total des dépenses
exports.getTotalDepenses = async (req, res) => {
  try {
    const result = await query('SELECT COALESCE(SUM(prix), 0) as total FROM achats');
    const total = result[0].total || 0;
    
    res.json({
      total: total,
      message: `Total des dépenses: ${total.toFixed(2)}€`
    });
  } catch (error) {
    console.error('Erreur lors du calcul du total des dépenses:', error);
    res.status(500).json({ error: 'Erreur lors du calcul du total des dépenses' });
  }
};
