// import { User } from "../db";
const {User} = require("../db")

async function userMiddleware(req, res, next) {
    // Implement user auth logic
    // You need to check the headers and validate the user from the user DB. Check readme for the exact headers to be expected

    const userName = req.headers.userName;
    const password = req.headers.password;

    const user = await User.findOne({userName: userName, password: password});
    if(!user){
        res.status(403).send("user not found")
    }
    else{
        next();
    }
}

module.exports = userMiddleware;