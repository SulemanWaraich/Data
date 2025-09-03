const { Router } = require("express");
const adminMiddleware = require("../middleware/admin");
const { Admin, Course } = require("../db")

const router = Router();

// Admin Routes
router.post('/signup', async (req, res) => {
    // Implement admin signup logic
    const adminName = req.headers.userName;
    const adminPass = req.headers.password;
    const email = req.headers.email;

    try {
        await Admin.create({userName: adminName, password: adminPass, email: email});
    } catch (error) {
        res.status(500).send("some exception occurs")
    }

    res.json({msg: "Admin created successfully"});
});

router.post('/courses', adminMiddleware, async (req, res) => {
    // Implement course creation logic
    const courseName = req.headers.title;
    const price = req.headers.price;
    console.log(courseName, price);
    

    try {
        await Course.create({title: courseName, price: price});
    } catch (error) {
        res.status(500).send("some exception occurs");   
    }

    res.json({msg: "Course created successfully"});
});

router.get('/courses', adminMiddleware, async (req, res) => {
    // Implement fetching all courses logic
    try {
        const courses = await Course.find()
        res.json({msg: courses});
    } catch (error) {
        res.status(500).send("some excetion occurs.");
    }
});

module.exports = router;