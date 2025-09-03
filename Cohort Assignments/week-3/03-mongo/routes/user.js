const { Router } = require("express");
const router = Router();
const userMiddleware = require("../middleware/user");
const { User, Course } =  require("../db");

// User Routes
router.post('/signup', async (req, res) => {
    // Implement user signup logic
    const userName = req.headers.userName;
    const password = req.headers.password;
    const email = req.headers.email;

    try {
        await User.create({userName: userName, password: password, email: email});
        res.json({msg: "user created successfully."});
    } catch (error) {
        res.status(500).send("some exception occurs");
    }
});

router.get('/courses', async (req, res) => {
    // Implement listing all courses logic
    const courses = await Course.find();
    res.json({msg: courses});
});

router.post('/courses/:courseId', userMiddleware, async (req, res) => {
    // Implement course purchase logic
    const courseId = req.params.courseId;
    const userName = req.headers.userName;

    const course = await Course.updateOne({userName: userName}, {"$push": {purchasedCourses: courseId}});
    res.json({msg: "Congratulation you purchase the course successfully.", course});
});

router.get('/purchasedCourses', userMiddleware, async (req, res) => {
    // Implement fetching purchased courses logic
    const user = User.findOne({userName: req.headers.userName})
    console.log(user.purchasedCourses);
    
    const courses = await Course.find()
    res.json({msg: courses})
});

module.exports = router