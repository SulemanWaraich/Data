const mongoose = require('mongoose');

// Connect to MongoDB
mongoose.connect('mongodb://sulemanwaraich094:vasion123@cluster0-shard-00-00.1bqjj.mongodb.net:27017,cluster0-shard-00-01.1bqjj.mongodb.net:27017,cluster0-shard-00-02.1bqjj.mongodb.net:27017/JWT?replicaSet=atlas-pobgge-shard-0&ssl=true&authSource=admin');

// Define schemas
const AdminSchema = new mongoose.Schema({
    // Schema definition here
    userName: String,
    email: String,
    password: String,
});

const UserSchema = new mongoose.Schema({
    // Schema definition here
    userName: String,
    email: String,
    password: String,
    purchasedCourses: [{type: mongoose.Schema.Types.ObjectId, ref: "Course"}]
});

const CourseSchema = new mongoose.Schema({
    // Schema definition here
    id: String,
    title: String,
    description: String,
    price: Number,
});

const Admin = mongoose.model('Admin', AdminSchema);
const User = mongoose.model('User', UserSchema);
const Course = mongoose.model('Course', CourseSchema);

module.exports = {
    Admin,
    User,
    Course
}