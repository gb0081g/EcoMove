const express = require('express');
const router = express.Router();
const {getAllUsers, loginUser} = require('../controllers/userControllers')

router.get('/users', getAllUsers);
router.post("/users/login", loginUser);


module.exports = router