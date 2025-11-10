const Avis = require('../models/Avis');
const Article = require('../models/Articles');

// Ajouter un avis
exports.createAvis = async (req, res) => {
  try {
    const avis = await Avis.create(req.body);

    // Ajouter l'avis dans l'article concerné
    await Article.findByIdAndUpdate(avis.article, {
      $push: { avis: avis._id }
    });

    res.status(201).json(avis);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Supprimer un avis
exports.deleteAvis = async (req, res) => {
  try {
    const avis = await Avis.findByIdAndDelete(req.params.id);

    // Retirer l'avis de l'article
    await Article.findByIdAndUpdate(avis.article, {
      $pull: { avis: avis._id }
    });

    res.json({ message: 'Avis supprimé' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
