const express = require('express');
const router = express.Router();
const achatController = require('../controllers/achatController');

// Ajouter un nouvel achat
router.post('/', achatController.ajouterAchat);

// Récupérer l'historique des achats
router.get('/', achatController.getHistorique);

module.exports = router;
