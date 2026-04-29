const express = require('express');
const router = express.Router();
const {getAllcomments, } = require('../controllers/commentsControllers')

router.get('/comments', getAllcomments);



module.exports = router
