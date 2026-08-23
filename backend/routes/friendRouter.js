const express = require('express');
const router = express.Router();
const authenticate = require('../middleware/auth.middleware');
const friendController = require('../controller/friendController');

/**
 * Accept friend request
 */
router.post('/accept/friend-request', authenticate, friendController.acceptFriendRequest);

/**
 * All friends
 */
router.get('/fetch/all-friends', authenticate, friendController.fetchAllFriends);

/**
 * Delete friend request
 */
router.post('/friend-request', authenticate, friendController.deleteRequest);

/**
 * Fetch all friend request
 */
router.get('/fetch/all-friend-request', authenticate, friendController.fetchAllRequest);

/**
 * Send friend request
 */
router.post('/send/friend-request', authenticate, friendController.sendFriendRequest);

/**
 * Confirm friends existence
 */
router.post('/verify/friend-existence', authenticate, friendController.confirmFriendsExistence);


module.exports = router;