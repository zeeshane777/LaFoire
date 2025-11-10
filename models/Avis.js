const mongoose = require('mongoose');

const avisSchema = new mongoose.Schema({
  rating: { type: Number, required: true },
  comment: String,
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  article: { type: mongoose.Schema.Types.ObjectId, ref: 'Article' }
});

module.exports = mongoose.model('Avis', avisSchema);
