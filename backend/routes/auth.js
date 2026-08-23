const express = require('express');
const authController = require('../controller/auth');
const authenticate = require('../middleware/auth.middleware');
const router = express.Router();


/**
 * Login route
 */
router.post('/login', authController.loginController);

/**
 * Auth verify user
 */
router.get('/middleware/authentication', authenticate, authController.AuthUser);

/**
 * Register route
 */
router.post('/register', authController.registerController);

/**
 * Logout route
 */
router.post('/logout', authController.logoutController);

module.exports = router;