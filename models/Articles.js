const mongoose = require('mongoose');

const articleSchema = new mongoose.Schema({
  name: String,
  content: String,
  category: String,
  brand: String,
  price: Number,
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  avis: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Avis' }],
  img: String,
  status: { type: Boolean, default: true },
  stock: Number
});

module.exports = mongoose.model('Article', articleSchema);
