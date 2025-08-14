const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// Route pour créer un nouvel utilisateur
router.post('/register', userController.createUser);

// Route pour récupérer tous les utilisateurs
router.get('/getUsers', userController.getAllUsers);

// Récupérer les utilisateurs par rôle
router.get('/role/:role', userController.getUsersByRole);

// modifier un utisateur 

router.put('/update/:id', userController.updateUser)
// Récupérer un utilisateur par ID
router.get('/:id', userController.getUserById);

// Supprimer un utilisateur
router.delete('/:id', userController.deleteUser);



module.exports = router;
