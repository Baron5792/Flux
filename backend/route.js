const express = require('express');
const app = express();
const cors = require('cors');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, './.env') });
const cookieParser = require('cookie-parser');

app.use(express.json());
app.use(cookieParser());

const corsOption = {
    origin: process.env.REACT_URL,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    credentials: true,
    allowedHeaders: ['Content-Type', 'Authorization'],
}

app.use(cors(corsOption));

app.use('/api/account', require('./controller/account.register'));
app.use('/api/account', require('./controller/account.login'));
app.use('/api/middleware', require('./controller/auth.user'));
app.use('/api/verify', require('./controller/auth.verify-user-existence'));
app.use('/api/send', require('./controller/auth.send-friend-request'));
app.use('/api/fetch', require('./controller/auth.fetch-all-friend-request'));
app.use('/api/accept', require('./controller/auth.accept-friend-request'));



const PORT = process.env.NODE_PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})