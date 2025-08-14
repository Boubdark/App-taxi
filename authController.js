const User = require('../models/user');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

module.exports.registerUser = async (req, res) => {
    try {
        const { nom, email, password, phone } = req.body;

        // Vérifie si l'utilisateur existe déjà
        const existingUser = await User.findOne({ email });
        if (existingUser) return res.status(400).json({ message: 'Email déjà utilisé' });

        // Hachage du mot de passe
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({ nom, email, password: hashedPassword, phone });
        await newUser.save();

        res.status(201).json({ message: 'Utilisateur créé avec succès', user: newUser });
    } catch (err) {
        res.status(500).json({ message: 'Erreur serveur', error: err.message });
    }
};
