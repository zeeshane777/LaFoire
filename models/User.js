const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  prenom: String,
  avatar: String,
  email: { type: String, required: true, unique: true },
  isActive: { type: Boolean, default: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['admin', 'user'], default: 'user' }
});

module.exports = mongoose.model('User', userSchema);
