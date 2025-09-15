// ========================================
// IMPORTATION DES MODULES (nos outils)
// ========================================
const express = require('express');        // Framework web principal
const cors = require('cors');              // Communication frontend/backend  
const helmet = require('helmet');          // Sécurité HTTP
const morgan = require('morgan');          // Logs des requêtes
require('dotenv').config();                // Variables d'environnement (.env)

// ========================================
// CRÉATION DE L'APPLICATION EXPRESS
// ========================================
const app = express();                     // Notre serveur web
const PORT = process.env.PORT || 5000;  // 5000 au lieu de 3001

// ========================================
// MIDDLEWARES (règles de fonctionnement)
// ========================================
app.use(helmet());                         // Protection contre attaques web
app.use(cors());                           // Autorise React (port 3000) à nous parler
app.use(morgan('combined'));               // Log chaque visite dans la console
app.use(express.json());                   // Comprend les données JSON du frontend
app.use(express.urlencoded({ extended: true })); // Comprend les formulaires

// ========================================
// ROUTES (nos "pages" API)
// ========================================
// Route de test - pour vérifier que ça fonctionne
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'SBA Tattoo API is running 🎨',
    timestamp: new Date().toLocaleString('fr-FR', {
      timeZone: 'Europe/Paris'
    }),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Route de base - message d'accueil
app.get('/', (req, res) => {
  res.json({ 
    message: 'Bienvenue sur l\'API SBA Tattoo !',
    endpoints: [
      'GET /health - Status de l\'API',          // ← Enlevez /api
      'Plus de routes bientôt...'
    ]
  });
});

// ========================================
// DÉMARRAGE DU SERVEUR
// ========================================
app.listen(PORT, () => {
  console.log('🚀========================================');
  console.log(`🎨 SBA Tattoo API démarrée !`);
  console.log(`📍 URL: http://localhost:${PORT}`);
  console.log(`🌍 Environnement: ${process.env.NODE_ENV || 'development'}`);
  console.log('🚀========================================');
});

// Export pour les tests
module.exports = app;