const mongoose = require('mongoose'); 
const User = require('../models/user') // Import du modèle User

// Créer un nouvel utilisateur
module.exports.createUser = async (req, res) => {
  try {
    const { nom, email, role, password, phone } = req.body;
    const newUser = new User({ nom, email, role, password, phone });
    await newUser.save();
    res.status(201).json({ message: 'Utilisateur créé avec succès', user: newUser });
  } catch (err) {
    res.status(400).json({ message: 'Erreur lors de la création de l’utilisateur', error: err.message });
  }
};

// Récupérer tous les utilisateurs
module.exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ message: "Erreur lors de la récupération des utilisateurs", error: err.message });
  }
};

// Récupérer les utilisateurs par rôle
module.exports.getUsersByRole = async (req, res) => {
  try {
    const role = req.params.role; // On récupère le rôle dans l'URL
    const users = await User.find({ role: role });

    if (users.length === 0) {
      return res.status(404).json({ message: `Aucun utilisateur trouvé avec le rôle '${role}'` });
    }

    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ message: "Erreur lors de la récupération par rôle", error: err.message });
  }
};

// Récupérer un utilisateur par ID
module.exports.getUserById = async (req, res) => {
  try {
    const id = req.params.id;
    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }

    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({ message: "Erreur lors de la récupération de l'utilisateur", error: err.message });
  }
};

// Mettre à jour un utilisateur
module.exports.updateUser = async (req, res) => {
  try {
    const id = req.params.id;
    const updatedData = req.body;

    const updatedUser = await User.findByIdAndUpdate(id, updatedData, {
      new: true, // Retourne l'objet mis à jour
      runValidators: true // Vérifie les validations du schéma
    });

    if (!updatedUser) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }

    res.status(200).json({ message: "Utilisateur mis à jour avec succès", user: updatedUser });
  } catch (err) {
    res.status(500).json({ message: "Erreur lors de la mise à jour de l'utilisateur", error: err.message });
  }
};

// Supprimer un utilisateur
module.exports.deleteUser = async (req, res) => {
  try {
    const id = req.params.id;

    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }

    res.status(200).json({ message: "Utilisateur supprimé avec succès" });
  } catch (err) {
    res.status(500).json({ message: "Erreur lors de la suppression de l'utilisateur", error: err.message });
  }
};


// Supprimer un utilisateur (si tu l’utilises)
module.exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "ID invalide" });
    }
    const deleted = await User.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: "Utilisateur non trouvé" });
    res.status(200).json({ message: "Utilisateur supprimé avec succès" });
  } catch (err) {
    res.status(500).json({ message: "Erreur lors de la suppression de l'utilisateur", error: err.message });
  }
}