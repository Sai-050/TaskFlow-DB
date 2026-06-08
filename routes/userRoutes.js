const express = require('express');
const router = express.Router();
const { registerUser, getUsers } = require('../controllers/userController');

// Routes mapped to controllers
router.route('/')
  .post(registerUser)
  .get(getUsers);

module.exports = router;
