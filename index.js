// index.js
const express = require('express');
const app = express();
const port = 3000;

// Middleware de base
app.use(express.json());

// Route GET
app.get('/', (req, res) => {
  res.send('Bienvenue sur Express.js !');
});

// Démarrer le serveur
app.listen(port, () => {
  console.log(`Serveur lancé sur http://localhost:${port}`);
});
