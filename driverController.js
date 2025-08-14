const { Types: { ObjectId } } = require("mongoose");
const Driver = require('../models/drive')

// Créer un chauffeur 
module.exports.createDriver = async (req, res) => {
  try {
    const { nom, email, phone, vehicule, disponibilite} = req.body;

    const driver = new Driver({ nom, email, phone, vehicule, disponibilite });
    await driver.save();

    res.status(201).json({ message: 'Chauffeur créé avec succès', driver });
  } catch (err) {
    if (err.code === 11000) {
      const field = Object.keys(err.keyValue)[0];
      return res.status(400).json({ message: `${field} déjà utilisé` });
    }
    res.status(400).json({ message: "Erreur lors de la création du chauffeur", error: err.message });
  }
};


// Récupérer tous les chauffeurs
exports.getAllDrivers = async (req, res) => {
  try {
    const drivers = await Driver.find();
    res.status(200).json(drivers);
  } catch (err) {
    res.status(500).json({ message: "Erreur lors de la récupération des chauffeurs", error: err.message });
  }
};



// Mettre à jour un chauffeur
exports.updateDriver = async (req, res) => {
  try {
    const { id } = req.params;

    // Vérifier l'ID
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ message: "ID invalide" });
    }

    // On permet de mettre à jour nom, email, phone, vehicule, disponibilite
    const updates = {};
    const allowed = ["nom", "email", "phone", "vehicule", "disponibilite"];
    for (const key of allowed) {
      if (key in req.body) updates[key] = req.body[key];
    }

    const updatedDriver = await Driver.findByIdAndUpdate(id, updates, {
      new: true,           // retourne le document mis à jour
      runValidators: true, // respecte les validations du schéma
    });

    if (!updatedDriver) {
      return res.status(404).json({ message: "Chauffeur non trouvé" });
    }

    res.status(200).json({ message: "Chauffeur mis à jour avec succès", driver: updatedDriver });
  } catch (err) {
    // Gestion des doublons (email/phone uniques)
    if (err.code === 11000) {
      const field = Object.keys(err.keyValue)[0];
      return res.status(400).json({ message: `${field} déjà utilisé` });
    }
    res.status(500).json({ message: "Erreur lors de la mise à jour du chauffeur", error: err.message });
  }
};

// Rechercher un chauffeur par ID
module.exports.getDriverById = async (req, res) => {
  try {
    const { id } = req.params;

    // Vérifier que l'ID est valide
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ message: "ID invalide" });
    }

    const driver = await Driver.findById(id);

    if (!driver) {
      return res.status(404).json({ message: "Chauffeur non trouvé" });
    }

    res.status(200).json(driver);
  } catch (err) {
    res.status(500).json({ message: "Erreur lors de la récupération du chauffeur", error: err.message });
  }
};

// Supprimer un chauffeur par ID
module.exports.deleteDriver = async (req, res) => {
  const { id } = req.params;

  // Vérifier que l'ID est valide
  if (!ObjectId.isValid(id)) {
    return res.status(400).json({ message: "ID invalide" });
  }

  try {
    const driver = await Driver.findByIdAndDelete(id);

    if (!driver) {
      return res.status(404).json({ message: "Chauffeur non trouvé" });
    }

    res.status(200).json({ message: "Chauffeur supprimé avec succès", driver });
  } catch (err) {
    res.status(500).json({
      message: "Erreur lors de la suppression du chauffeur",
      error: err.message
    });
  }
};

