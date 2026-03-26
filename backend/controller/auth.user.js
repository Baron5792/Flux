const express = require('express');
const authenticate = require('../middleware/auth.middleware');
const connection = require('../config/database');
const router = express.Router();

router.get('/authentication', authenticate, async(req, res) => {
    try {
        const currentId = req.user.userId;

        // fetch all from users
        const [fetchData] = await connection.execute('SELECT * FROM users WHERE id = ?', [currentId]);

        const data = fetchData[0];

        return res.status(200).json({ success: true, data: data });
    }

    catch (error) {
        console.error(error);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
})

module.exports = router;