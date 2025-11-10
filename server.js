require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const app = express();

// Middleware pour parser le JSON
app.use(express.json());

// Connexion à MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connecté'))
  .catch(err => console.error('❌ Erreur MongoDB :', err));

// Importation des routes
const userRoutes = require('./routes/user.routes');
const articleRoutes = require('./routes/articles.routes');
const avisRoutes = require('./routes/avis.routes');

app.use('/images', express.static('images'));

// Utilisation des routes
app.use('/api/users', userRoutes);
app.use('/api/articles', articleRoutes);
app.use('/api/avis', avisRoutes);

// Lancement du serveur
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur lancé sur le port ${PORT}`);
});
