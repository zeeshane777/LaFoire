const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');

// Ajouter un user
router.post('/', userController.createUser);

// Lire tous les users
router.get('/', userController.getAllUsers);

// Lire un user par ID
router.get('/:id', userController.getUserById);

// Supprimer un user
router.delete('/:id', userController.deleteUser);

module.exports = router;
