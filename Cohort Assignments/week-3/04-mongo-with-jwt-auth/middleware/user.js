const jwt = require('jsonwebtoken');

function userMiddleware(req, res, next) {
    // Implement user auth logic
    // You need to check the headers and validate the user from the user DB. Check readme for the exact headers to be expected

    const token = req.headers.Authorization;
    const secret = "Suleman";
    
    try {
        jwt.verify(token, secret);
    } catch (error) {
        res.status(403).send("You are not authorized!");
    }

    next();
}

module.exports = userMiddleware;