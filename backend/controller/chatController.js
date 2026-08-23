const express = require('express');
const router = express.Router();


/**
 * API for chat-authentication
 */
const chatAuthentication =  async (req, res) => {
    try {   
        const { email } = req.body;
        const userId = req.user.userId;

        if (!email) {
            return res.status(404).json({ success: false, message: 'Invalid JSON format' });
        }

        // check if user is a registered user
        const [confirmRegistration] = await connection.execute('SELECT id, firstname, lastname FROM users WHERE email = ?', [email]);
        if (confirmRegistration.length === 0) {
            return res.status(400).json({ success: false, message: 'Unauthorized access!' });
        }

        const user = confirmRegistration[0];

        // restrict user from texting themselves
        if (userId === user.id) {
            return res.status(400).json({ success: false, message: 'Cannot chat with yourself' })
        }

        // confirm they're friends
        const [confirm] = await connection.execute('SELECT id FROM friends WHERE (your_id = ? AND friend_id = ?) OR (your_id = ? AND friend_id = ?)', [userId, user.id, user.id, userId]);
        if (confirm.length === 0) {
            return res.status(400).json({ success: false, message: 'Unauthorized: You are not friends with this user' });
        }

        return res.status(200).json({ success: true, data: {
            firstname: user.firstname,
            lastname: user.lastname,
            id: user.id
        } })
    }

    catch (error) {
        console.error('Check chat auth: ', error);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
}


module.exports = { chatAuthentication }