const express = require('express');
const router = express.Router();
const driverController = require('../controllers/driverController')

// Créer un chauffeur (seule route pour l’instant)
router.post('/create', driverController.createDriver);

// Récupérer tous les chauffeurs
router.get('/getDrivers', driverController.getAllDrivers);

// Mettre à jour un chauffeur
router.put('/update/:id', driverController.updateDriver);

// Récupérer un chauffeur par ID
router.get('/:id', driverController.getDriverById);

// Supprimer un chauffeur
//router.delete('/:id', driverController.deleteDriver);




module.exports = router;
