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

app.use('/api/auth', require('./routes/auth'));
app.use('/api/friend', require('./routes/friendRouter'));
app.use('/api/chat', require('./routes/chatRouter'));



const PORT = process.env.NODE_PORT || 5000;
app.listen(PORT, () => {
    console.log(`SERVER RUNNING ON PORT ${PORT}`);
})