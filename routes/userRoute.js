const router = require('express').Router();
const User = require('../models/usermodel');
const { registerUser } = require('../controllers/userController');

router.post("/signup", registerUser);

module.exports = router;