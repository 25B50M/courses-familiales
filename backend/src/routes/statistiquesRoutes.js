const express = require('express');
const router = express.Router();
const statistiquesController = require('../controllers/statistiquesController');

// Récupérer le produit le plus acheté
router.get('/top-produit', statistiquesController.getTopProduit);

// Récupérer le total des dépenses
router.get('/total-depenses', statistiquesController.getTotalDepenses);

module.exports = router;
