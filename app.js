const express = require('express');
const path = require('path');
const voituresRoutes = require('./src/routes/voitures');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir les fichiers statiques
app.use(express.static('public'));

// Route pour la page d'accueil (dashboard)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Routes
app.use('/api/voitures', voituresRoutes);

// Route documentation API
app.get('/api/docs', (req, res) => {
  res.json({ 
    message: 'API Garage - Gestion des véhicules', 
    endpoints: {
      'GET /api/voitures': 'Lister tous les véhicules',
      'GET /api/voitures/:id': 'Récupérer un véhicule par ID',
      'POST /api/voitures': 'Créer un nouveau véhicule',
      'PUT /api/voitures/:id': 'Modifier un véhicule',
      'DELETE /api/voitures/:id': 'Supprimer un véhicule'
    }
  });
});

// Démarrage du serveur
app.listen(PORT, () => {
  console.log(`🚗 Serveur démarré sur http://localhost:${PORT}`);
  console.log(`📖 Documentation API : http://localhost:${PORT}`);
});

module.exports = app;