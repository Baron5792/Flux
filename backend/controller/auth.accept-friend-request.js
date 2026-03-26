const express = require('express');
const authenticate = require('../middleware/auth.middleware');
const connection = require('../config/database');
const router = express.Router();

router.post('/friend-request', authenticate, async (req, res) => {
    try {
        const { id } = req.body;
        const userId = req.user.userId;

        // verify that that the user still exist
        const [verifyId] = await connection.execute('SELECT id FROM users WHERE id = ?', [id]);
        if (verifyId.length === 0) {
            console.error("User doesn't exist in the accept-friend-request");
            return res.status(404).json({ success: false, message: 'Something went wrong' });
        }

        // verify that the request still exist
        const [verifyRequest] = await connection.execute('SELECT * FROM friend_requests WHERE sender_id = ? AND receiver_id = ?', [id, userId]);
        if (verifyRequest.length === 0) {
            return res.status(400).json({ success: false, message: 'An error occured while processing your request' });
        }

        const [updateFriendsList] = await connection.execute('INSERT INTO friends (your_id, friend_id) VALUES (?, ?)', [userId, id]);
        if (updateFriendsList.affectedRows === 0) {
            console.error('An error occured while updating the friends table')
            return res.status(400).json({ success: false, message: 'An error occured during the  process' });
        }

        // delete from friend request is successful
        

    }

    catch (error) {
        console.error('Accept friend request', error);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
})

module.exports = router;