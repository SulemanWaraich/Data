const { Router } = require("express");
const adminMiddleware = require("../middleware/admin");
const {Admin, Course} = require('../db')
const router = Router();
const jwt = require('jsonwebtoken')

// Admin Routes
router.post('/signup', async (req, res) => {
    // Implement admin signup logic
    const username = req.headers.username;
    const email = req.headers.email;
    const password = req.headers.password;

    try {
        await Admin.create({userName: username, email: email, password: password});
        res.json({msg: "Admin created successfully!"});

    } catch (error) {
        res.status(500).send("Error occurred");
    }
});

router.post('/signin', async (req, res) => {
    // Implement admin signin logic
    const username = req.headers.username;
    const password = req.headers.password;
    const payload = {userName: username, role: 'admin'}
    const secret = "Suleman";

    try {
        await Admin.findOne({userName: username, password: password});    
        const token = jwt.sign(payload, secret);
        res.json({msg: "Signed In Successfully", token});
    } catch (error) {
        res.status(404).send("Admin not found.");
    }
});

router.post('/courses', adminMiddleware, async (req, res) => {
    // Implement course creation logic
    const title = req.body.title;
    const description = req.body.description;
    const price = req.body.price;
    const id = req.body.id;

    try {
        await Course.create({id: id, title: title, description: description, price: price});
        res.json({msg: "Course created successfully!"});
    } catch (error) {
        res.status(500).send("something happened");
    }
});

router.get('/courses', adminMiddleware, async (req, res) => {
    // Implement fetching all courses logic
    try {
        const courses = await Course.find()
        res.json({course: courses});
    } catch (error) {
        res.status(502),send("Page not found.")
    }
});

module.exports = router;