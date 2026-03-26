const express = require('express');
const authenticate = require('../middleware/auth.middleware');
const connection = require('../config/database');
const router = express.Router();

router.get('/all-friend-request', authenticate, async (req, res) => {
    const userId = req.user.userId;
    try {
        // FETCH USERS DATA FROM THE SEND REQUEST TABLE USING ID
        const [request] = await connection.execute('SELECT sender_id FROM friend_requests WHERE receiver_id = ?', [userId]);
        if (request.length === 0) {
            return res.status(200).json({ success: true, data: [] })
        }

        // map just the sender id into an array
        const senderIds = request.map(r => r.sender_id);

        // fetch the users profiles for those specific IDs
        const placeholders = senderIds.map(() => '?').join(',');

        const [users] = await connection.execute(`
            SELECT id, fullname, email, avatar FROM users WHERE id IN (${placeholders})    
        `, senderIds);

        return res.status(200).json({ success: true, data: users });
    }

    catch (error) {
        console.error('Internal server error', error);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
})

module.exports = router;