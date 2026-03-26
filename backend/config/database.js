const database = require('mysql2/promise');
const path =  require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const connection = database.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    connectTimeout: 10,
    queueLimit: 0,
    waitForConnections: true
})

module.exports = connection;