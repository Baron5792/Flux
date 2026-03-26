const express = require('express');
const connection = require('../config/database');
const router = express.Router();
const bcrypt = require('bcrypt');

router.post('/register', async (req, res) => {
    const { fullname, email, password, confirmPassword } = req.body;

    if (!fullname || !email || !password || !confirmPassword) {
        return res.status(400).json({ success: false, message: 'All fields are required.' })
    }

    if (password !== confirmPassword) {
        return res.status(400).json({ success: false, message: 'Passwords do not match.' });
    }

    // check if email address exists
    const [verifyEmail] = await connection.execute('SELECT id FROM users WHERE email = ?', [email]);
    if (verifyEmail.length > 0) {
        return res.status(400).json({ success: false, message: 'Email address is already in use.' });
    }

    try {
        // hash password
        const passwordHash = await bcrypt.hash(password, 10);

        // create a new user
        const [createUser] = await connection.execute('INSERT INTO users (fullname, email, password) VALUES (?, ?, ?)', [fullname, email, passwordHash]);

        if (createUser.affectedRows === 1) {
            return res.status(201).json({ success: true, message: 'Account created successfully.' });
        }

        return res.status(500).json({ success: false, message: 'Failed to connect to the database.' });
    }

    catch (error) {
        return res.status(500).json({ success: false, message: 'Something went wrong.' });
    }
})


module.exports = router;