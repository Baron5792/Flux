const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const connection = require('../config/database')
const jwt = require('jsonwebtoken');
const path = require('path');
// require('dotenv').config({ path: path.join(__dirname, '../.env') })

router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // check if email exist
        const [confirmEmail] = await connection.execute('SELECT * FROM users WHERE email = ?', [email]);
        if (confirmEmail.length === 0) {
            return res.status(400).json({ success: false, message: 'Invalid email or password' });
        }

        const user = confirmEmail[0];

        // validate password
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({ success: false, message: 'Invalid email or password' });
        }

        // save identity
        const token = jwt.sign({ userId: user.id, email: user.email }, process.env.NODE_SECRET_KEY, { expiresIn: '7d' });

        res.cookie('flux_session', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 7 * 24 * 60 * 60 * 1000,
            sameSite: 'strict'
        })

        return res.status(200).json({ success: true, message: 'Login successful' });
    }

    catch (error) {
        console.error(error);
        return res.status(500).json({ success: false, message: `Internal server error` })
    }
})

module.exports = router;