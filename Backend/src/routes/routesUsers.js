const express = require('express');
const router = express.Router();
const {getAllUsers, signInUser} = require('../controllers/userControllers')

router.get('/users', getAllUsers);
router.post('/users/signin', signInUser);

module.exports = router