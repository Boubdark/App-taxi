const express = require("express");
const router = express.Router();
const tripController = require("../controllers/tripController");

// Créer un trajet
router.post("/create", tripController.createTrip);

// Récupérer tous les trajets
router.get("/all", tripController.getAllTrips);

// Récupérer un trajet par ID
router.get("/:id", tripController.getTripById);

// Mettre à jour un trajet
router.put("/update/:id", tripController.updateTrip);

// Supprimer un trajet
router.delete("/delete/:id", tripController.deleteTrip);

// Filtrer les trajets
router.get("/trier", tripController.filterTrips);

module.exports = router;
