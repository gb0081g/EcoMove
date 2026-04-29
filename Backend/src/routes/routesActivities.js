const express = require('express');
const router = express.Router();
const {getAllActivities} = require('../controllers/activitiesControllers')

router.get('/activities', getAllActivities);

module.exports = router