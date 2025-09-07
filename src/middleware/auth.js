const jwt = require('jsonwebtoken');
const User = require('../models/user');
require('dotenv').config();


const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret';


async function authMiddleware(req, res, next) {
const header = req.headers.authorization;
if (!header) return res.status(401).json({ error: 'No token' });
const parts = header.split(' ');
if (parts.length !== 2) return res.status(401).json({ error: 'Invalid token' });
const token = parts[1];
try {
const payload = jwt.verify(token, JWT_SECRET);
const user = await User.findByPk(payload.id);
if (!user) return res.status(401).json({ error: 'User not found' });
req.user = user;
next();
} catch (err) {
return res.status(401).json({ error: 'Invalid token' });
}
}


function requireRole(...roles) {
return (req, res, next) => {
if (!req.user) return res.status(401).json({ error: 'Not authenticated' });
if (!roles.includes(req.user.role)) return res.status(403).json({ error: 'Forbidden' });
next();
};
}


module.exports = { authMiddleware, requireRole };