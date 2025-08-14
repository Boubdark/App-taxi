const Trip = require("../models/tripModel");

// Créer un nouveau trajet
module.exports.createTrip = async (req, res) => {
  try {
    const { user, driver, origin, destination, date, price } = req.body;

    const newTrip = new Trip({ user, driver, origin, destination, date, price });
    await newTrip.save();

    res.status(201).json({ message: "Trajet créé avec succès", trip: newTrip });
  } catch (err) {
    res.status(400).json({ message: "Erreur lors de la création du trajet", error: err.message });
  }
};

// Récupérer tous les trajets
module.exports.getAllTrips = async (req, res) => {
  try {
    const trips = await Trip.find()
      .populate("user", "nom email")     // on récupère le nom et email de l'utilisateur
      .populate("driver", "nom email"); // on récupère le nom et email du chauffeur

    if (trips.length === 0) {
      return res.status(404).json({ message: "Aucun trajet trouvé" });
    }

    res.json(trips);
  } catch (err) {
    res.status(500).json({ message: "Erreur lors de la récupération des trajets", error: err.message });
  }
};

// Récupérer un trajet par ID
module.exports.getTripById = async (req, res) => {
  try {
    const { id } = req.params;
    const trip = await Trip.findById(id)
      .populate("user", "nom email")
      .populate("driver", "nom email");

    if (!trip) {
      return res.status(404).json({ message: "Trajet non trouvé" });
    }

    res.json(trip);
  } catch (err) {
    res.status(500).json({ message: "Erreur lors de la récupération du trajet", error: err.message });
  }
};

// Mettre à jour un trajet par ID
module.exports.updateTrip = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const updatedTrip = await Trip.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true }
    );

    if (!updatedTrip) {
      return res.status(404).json({ message: "Trajet non trouvé" });
    }

    res.json({ message: "Trajet mis à jour avec succès", trip: updatedTrip });
  } catch (err) {
    res.status(500).json({ message: "Erreur lors de la mise à jour du trajet", error: err.message });
  }
};

// Supprimer un trajet par ID
module.exports.deleteTrip = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedTrip = await Trip.findByIdAndDelete(id);

    if (!deletedTrip) {
      return res.status(404).json({ message: "Trajet non trouvé" });
    }

    res.json({ message: "Trajet supprimé avec succès", trip: deletedTrip });
  } catch (err) {
    res.status(500).json({ message: "Erreur lors de la suppression du trajet", error: err.message });
  }
};

// Filtrer les trajets selon chauffeur, utilisateur ou status
module.exports.filterTrips = async (req, res) => {
  try {
    const { driver, user, status } = req.query;

    const filter = {};
    if (driver) filter.driver = driver;
    if (user) filter.user = user;
    if (status) filter.status = status;

    const trips = await Trip.find(filter)
      .populate("user", "nom email")
      .populate("driver", "nom email");

    if (trips.length === 0) {
      return res.status(404).json({ message: "Aucun trajet trouvé avec ces critères" });
    }

    res.json(trips);
  } catch (err) {
    res.status(500).json({ message: "Erreur lors de la récupération des trajets", error: err.message });
  }
};

