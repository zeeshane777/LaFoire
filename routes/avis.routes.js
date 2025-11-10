const express = require('express');
const router = express.Router();
const avisController = require('../controllers/avis.controller');

// Ajouter un avis
router.post('/', avisController.createAvis);

// Supprimer un avis
router.delete('/:id', avisController.deleteAvis);

module.exports = router;
