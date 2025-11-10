const Article = require('../models/Articles');
const Avis = require('../models/Avis');

// Créer un article
exports.createArticle = async (req, res) => {
  try {
    const article = await Article.create(req.body);
    res.status(201).json(article);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Lire tous les articles
exports.getAllArticles = async (req, res) => {
  try {
    const articles = await Article.find().populate('user').populate('avis');
    res.json(articles);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Lire un article par ID
exports.getArticleById = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id).populate('user').populate('avis');
    if (!article) return res.status(404).json({ message: 'Article non trouvé' });
    res.json(article);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Modifier un article
exports.updateArticle = async (req, res) => {
  try {
    const article = await Article.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(article);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Supprimer un article
exports.deleteArticle = async (req, res) => {
  try {
    await Article.findByIdAndDelete(req.params.id);
    res.json({ message: 'Article supprimé' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Récupérer les avis d’un article
exports.getAvisForArticle = async (req, res) => {
  try {
    const avis = await Avis.find({ article: req.params.id }).populate('user');
    res.json(avis);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Trier les articles par prix
exports.sortByPrice = async (req, res) => {
  try {
    const articles = await Article.find().sort({ price: 1 }); // croissant
    res.json(articles);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Trier les articles par note moyenne
exports.sortByRating = async (req, res) => {
  try {
    const articles = await Article.find().populate('avis');
    const sorted = articles.sort((a, b) => {
      const avgA = a.avis.reduce((sum, a) => sum + a.rating, 0) / (a.avis.length || 1);
      const avgB = b.avis.reduce((sum, a) => sum + a.rating, 0) / (b.avis.length || 1);
      return avgB - avgA;
    });
    res.json(sorted);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
