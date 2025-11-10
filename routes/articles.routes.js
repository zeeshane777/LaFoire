const express = require('express');
const router = express.Router();
const articleController = require('../controllers/articles.controller');

router.post('/', articleController.createArticle);
router.get('/', articleController.getAllArticles);
router.get('/:id', articleController.getArticleById);
router.put('/:id', articleController.updateArticle);
router.delete('/:id', articleController.deleteArticle);

// Récupérer les avis d’un article
router.get('/:id/avis', articleController.getAvisForArticle);

// Tri par prix
router.get('/sort/price', articleController.sortByPrice);

// Tri par note
router.get('/sort/rating', articleController.sortByRating);

module.exports = router;
