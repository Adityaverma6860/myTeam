const express = require('express');
const router = express.Router();
const { Jwtauthenticate
  
} = require("../middleware/jwt"); 
const {
  registerUser,
  loginUser,
  getAllUsers,
  getLoggedInUser,
  getUserById,
  updateUser,
  deleteUser
} = require('../controllers/user');

router.post('/register', registerUser);
router.post('/login', loginUser);

router.get('/allUser', getAllUsers);
router.get('/loginUser', Jwtauthenticate,  getLoggedInUser);
router.get('/:id', getUserById);
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);

module.exports = router;
