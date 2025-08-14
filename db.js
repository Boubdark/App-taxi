//liaison de la base de données au serveur
const mongoose = require('mongoose');
const connectDB = async () => {
    try {
          mongoose.set('strictQuery', false);
          await mongoose.connect(process.env.MONGO_URL);
            console.log('Mongo connectée avec succès');
    }catch (error)
    {
        console.error('Erreur de connexion à MongoDB:', error);
        process.exit(1); // Arrête le processus en cas d'erreur de connexion
    }

};

module.exports = connectDB;
