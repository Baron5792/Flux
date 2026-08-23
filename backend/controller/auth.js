const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const connection = require('../config/database')
const jwt = require('jsonwebtoken');
const authenticate  = require('../middleware/auth.middleware');


/**
 * Auth verification
 */
const AuthUser = async(req, res) => {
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
}



/**
 * Login Controller
 */
const loginController = async (req, res) => {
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
            sameSite: 'strict',
            path: '/'
        })

        return res.status(200).json({ success: true, message: 'Login successful' });
    }

    catch (error) {
        console.error(error);
        return res.status(500).json({ success: false, message: `Internal server error` })
    }
}

/**
 * Register Controller
 */

const registerController =  async (req, res) => {
    const { firstname, lastname, email, password, confirmPassword } = req.body;

    if (!firstname || !email || !password || !confirmPassword || !lastname) {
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

        // const generateUsername = (prefix = "user") => {
        //     const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        //     let result = prefix; // Start with "user"
            
        //     for (let i = 0; i < 6; i++) {
        //         const randomIndex = Math.floor(Math.random() * characters.length);
        //         result += characters.charAt(randomIndex);
        //     }
            
        //     return result;
        // };

        // const newUserName = generateUsername();

        // create a new user
        const [createUser] = await connection.execute('INSERT INTO users (firstname, lastname, email, password) VALUES (?, ?, ?, ?)', [firstname, lastname, email, passwordHash]);

        if (createUser.affectedRows === 1) {
            return res.status(201).json({ success: true, message: 'Account created successfully.' });
        }

        return res.status(500).json({ success: false, message: 'Failed to connect to the database.' });
    }

    catch (error) {
        return res.status(500).json({ success: false, message: 'Something went wrong.' });
    }
}


/**
 * Logout Controller
 */
const logoutController = async (req, res) => {
    const { id } = req.body;
    if (!id) {
        return res.status(401).json({ success: false, message: 'Token has expired' });
    }

    try {
        res.clearCookie('flux_session', {
            httpOnly: true,
            sameSite: 'strict',
            secure: process.env.NODE_ENV === 'production',
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        return res.status(200).json({ success: true, message: 'Logout successful' });
    }

    catch (error) {
        console.error('Internal server error: ', error);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
}


module.exports = { loginController, registerController, logoutController, AuthUser };