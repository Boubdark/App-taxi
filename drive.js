const mongoose = require('mongoose');

const driverSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  phone: { type: String, required: true, unique: true },
  vehicule: {
    marque: { type: String, required: true },
    immatriculation: { type: String, required: true }
  },
  disponibilite: { type: Boolean, default: true } // true = disponible, false = occupé
}, { timestamps: true });

module.exports = mongoose.model('Driver', driverSchema);
