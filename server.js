const express= require('express');
// const  { path } = require('express/lib/application');
const dotenv = require('dotenv').config({path :'./config/.env'});// Chargement des variables d'environnement
const connectDB = require('./config/db');// Import de la fonction de connexion à la base de données
const userRoutes = require('./routes/userRoutes'); // Import des routes utilisateur
const driverRoutes = require('./routes/driverRoutes'); // Import des routes chauffeur
const tripRoutes = require("./routes/tripRoutes"); // Import des routes trajet
const authRoutes = require('./routes/authRoutes'); // Import des routes d'authentification


const app = express();
app.use(express.json()); // pour lire JSON dans POST

connectDB(); // Connexion à la base de données MongoDB

// Routes
app.use('/api/drivers', driverRoutes); // Utilisation des routes chauffeur
app.use('/api/users', userRoutes ); // Utilisation des routes utilisateur
app.use('/api/trajets', tripRoutes); // Utilisation des routes trajet
app.use('/api/auth', authRoutes); // Utilisation des routes d'authentification



// Démarrage du serveur
app.listen(process.env.PORT, () => {
    console.log(`Le serveur est lancé sur le port: ${process.env.PORT}`);
});