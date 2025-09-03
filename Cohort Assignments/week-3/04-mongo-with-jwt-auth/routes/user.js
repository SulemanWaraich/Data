const { Router } = require("express");
const router = Router();
const userMiddleware = require("../middleware/user");
const jwt = require('jsonwebtoken')
const {User, Course} = require('../db')


// User Routes
router.post('/signup', async (req, res) => {
    // Implement user signup logic
    const username = req.headers.username;
    const email = req.headers.email;
    const password = req.headers.password;

    try {
        await User.create({userName: username, email: email, password: password});
        res.json({msg: "Admin created successfully!"});

    } catch (error) {
        res.status(500).send("Error occurred");
    }
});

router.post('/signin', async (req, res) => {
    // Implement admin signup logic
    const username = req.headers.username;
    const password = req.headers.password;
    const payload = {userName: username, role: 'admin'}
    const secret = "Suleman";

    try {
        const admin = await User.findOne({userName: username, password: password});    
        const token = jwt.sign(payload, secret);
        res.json({msg: "Signed In Successfully", token});
    } catch (error) {
        res.status(404).send("Admin not found.");
    }
});

router.get('/courses', async (req, res) => {
    // Implement listing all courses logic
    try {
        const courses = await Course.find()
        res.json({course: courses});
    } catch (error) {
        res.status(502),send("Page not found.")
    }
});

router.post('/courses/:courseId', userMiddleware, async (req, res) => {
    // Implement course purchase logic
    const user = req.headers.username
    const userId = req.params.courseId;

    await User.updateOne({userName: user}, {"$push": {purchasedCourses: userId}})
    res.json({msg: "Purchased Successfully."})

});

router.get('/purchasedCourses', userMiddleware, (req, res) => {
    // Implement fetching purchased courses logic
    const username = req.headers.username;
    const user = User.findOne({userName: username});

    user.find({"$in": {purchasedCourses}})


});

module.exports = router