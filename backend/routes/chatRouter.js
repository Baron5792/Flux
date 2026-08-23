const express = require('express');
const router = express.Router();
const authenticate = require('../middleware/auth.middleware');

const chatAuth = require('../controller/chatController');

router.post('/chat-authentication', authenticate, chatAuth.chatAuthentication);


module.exports = router;