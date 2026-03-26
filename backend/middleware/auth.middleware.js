const jwt = require('jsonwebtoken');

const authenticate = (req, res, next) => {
    try {
        const token = req.cookies['flux_session'] || res.cookies.flux_session;

        if (!token) {
            return res.status(401).json({ success: false, message: 'No token, authorization denied' });
        }

        const decode = jwt.verify(token, process.env.NODE_SECRET_KEY);

        req.user = decode;

        next();
    }

    catch (error) {
        console.error(error.message);
        return res.status(401).json({ success: false, message: 'Token is not valid' });
    }
}

module.exports = authenticate;