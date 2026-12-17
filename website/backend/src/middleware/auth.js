const admin = require('firebase-admin');
require('../config/firebase'); // make sure the Admin SDK is initialized

// Verifies the Firebase ID token sent by the frontend as "Authorization: Bearer <token>"
// and exposes the decoded user (uid, email, ...) as req.user.
const auth = async (req, res, next) => {
    const header = req.header('Authorization') || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : null;

    if (!token) {
        return res.status(401).json({ message: 'No token, authorization denied' });
    }

    try {
        req.user = await admin.auth().verifyIdToken(token);
        next();
    } catch (error) {
        console.error('Auth middleware - token verification failed:', error.code || error.message);
        res.status(401).json({ message: 'Token is not valid' });
    }
};

module.exports = auth;
