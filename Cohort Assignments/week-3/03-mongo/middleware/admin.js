// Middleware for handling auth
// import { Admin } from "../db";
const { Admin } = require("../db")

async function adminMiddleware(req, res, next) {
    // Implement admin auth logic
    // You need to check the headers and validate the admin from the admin DB. Check readme for the exact headers to be expected

    const userName = req.headers.userName;
    const password = req.headers.password;

    const admin = await Admin.findOne({userName: userName, password: password});
    if(!admin){
        res.status(403).send("Admin not found!");
    }
    else{
        next();
    }
}

module.exports = adminMiddleware;