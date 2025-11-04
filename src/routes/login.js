const express = require('express');
const router = express.Router();
const loginController = require('../controllers/loginController');

router.get('/', (req, res) => res.redirect('/user-login'));
router.get('/user-login', loginController.getLoginPage);
router.get('/user-login', loginController.postLogin);
router.get('/forgot-password', loginController.getForgotPassword);

module.exports = router;
