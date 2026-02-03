const { query, run } = require('../config/database');
const bcrypt = require('bcryptjs');

// Inscriptionexports.register = async (req, res) => {
  try {
    const { nom, email, mot_de_passe } = req.body;
    if (!nom || !email || !mot_de_passe) {
      return res.status(400).json({ error: 'Tous les champs sont obligatoires' });
    }
    const userExists = await query('SELECT id FROM utilisateurs WHERE email = ?', [email]);
    if (userExists.length > 0) {
      return res.status(400).json({ error: 'Cet email est déjà utilisé' });
    }
    const hash = await bcrypt.hash(mot_de_passe, 10);
    const result = await run('INSERT INTO utilisateurs (nom, email, mot_de_passe) VALUES (?, ?, ?)', [nom, email, hash]);
    res.status(201).json({ id: result.id, nom, email });
  } catch (error) {
    console.error('Erreur inscription:', error);
    res.status(500).json({ error: "Erreur lors de l'inscription" });
  }
};

// Connexion
exports.login = async (req, res) => {
  try {
    const { email, mot_de_passe } = req.body;
    if (!email || !mot_de_passe) {
      return res.status(400).json({ error: 'Tous les champs sont obligatoires' });
    }
    const users = await query('SELECT * FROM utilisateurs WHERE email = ?', [email]);
    if (users.length === 0) {
      return res.status(400).json({ error: 'Email ou mot de passe incorrect' });
    }
    const user = users[0];
    const valid = await bcrypt.compare(mot_de_passe, user.mot_de_passe);
    if (!valid) {
      return res.status(400).json({ error: 'Email ou mot de passe incorrect' });
    }
    // Pour la démo, pas de JWT, juste retour user (à sécuriser en prod)
    res.json({ id: user.id, nom: user.nom, email: user.email });
  } catch (error) {
    console.error('Erreur connexion:', error);
    res.status(500).json({ error: 'Erreur lors de la connexion' });
  }
};
