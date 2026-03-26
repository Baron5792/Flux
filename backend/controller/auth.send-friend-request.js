const express = require('express');
const authenticate = require('../middleware/auth.middleware');
const connection = require('../config/database');
const router = express.Router();

router.post('/friend-request', authenticate, async (req, res) => {
    const { userId } = req.body;
    const senderId = req.user.userId;
    try {
        if (!userId) {
            return res.status(400).json({ success: false, message: 'Invalid JSON format' });
        }

        // verify user exist
        const [verifyExistence] = await connection.execute('SELECT id FROM users WHERE id = ?', [userId]);
        if (verifyExistence.length === 0) {
            return res.status(400).json({ success: false, message: 'User does not exist' });
        }

        // verify if request has been sent already
        const [checkRequests] = await connection.execute('SELECT * FROM friend_requests WHERE sender_id = ? AND receiver_id = ? LIMIT 1', [senderId, userId]);
        if (checkRequests.length === 1) {
            return res.status(400).json({ success: false, message: 'Request has been sent already' });
        }

        // send a new request
        const [sendNewRequest] = await connection.execute('INSERT INTO friend_requests (sender_id, receiver_id) VALUES (?, ?)', [senderId, userId]);

        if (sendNewRequest.affectedRows === 1) {
            return res.status(201).json({ success: true, message: 'Success' });
        }

        return res.status(500).json({ success: false, message: 'An internal server error occured.' })
    }

    catch (error) {
        console.error(`Internal error: `, error);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
})

module.exports = router;