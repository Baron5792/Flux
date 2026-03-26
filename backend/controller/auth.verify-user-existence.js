const express = require('express');
const authenticate = require('../middleware/auth.middleware');
const connection = require('../config/database');
const router = express.Router();

router.post('/user-existence', authenticate, async (req, res) => {
    const { add_user_input } = req.body;

    try {
        // verify email exist
        const userId = req.user.userId;
        const [verifyEmail] = await connection.execute("SELECT * FROM users WHERE id != ? AND email = ?", [userId, add_user_input]);
        if (verifyEmail.length === 0) {
            return res.status(404).json({ success: false, message: 'No user found.' });
        }

        const user = verifyEmail[0];
        const userData = {
            id: user.id,
            fullname: user.fullname,
            email: user.email,
            avatar: user.avatar,
        }

        return res.status(200).json({ success: true, data: userData })
    }

    catch (error) {
        console.error('Internal server error: ', error);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
})

module.exports = router;