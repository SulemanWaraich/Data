import express from 'express';
import mongoose from "mongoose";
import connectDB from "./db.js";

const app = express();

connectDB()
.then(() => {
  app.listen(8000 || 3000, () => {
    console.log(`Server is running at port: ${8000}`);
  })
})
.catch((err) => {
  console.log("MONGODB connection failed !!! ",err);
})

const User = mongoose.model('Users', {name: String, email: String, password: String});

// const user = new User({
//   name: "Suleman",
//   email: "abc123@gmail.com",
//   password: "jbh123"
// });
// user.save();

app.use(express.json());

app.post('/signUp', async (req, res) => {
  const name = req.body.name;
  const email = req.body.email;
  const password = req.body.password;

  const existedUser = await User.findOne({email: email})
  if(existedUser){
    return res.status(400).send("user already exists");
  }

  const user = new User({
    name: name,
    email: email,
    password: password
  });

  user.save();
  res.json({"msg": "user created successfully"})

})










/*
import express from "express";
const app = express();

( async () => 
  {
    try {
      mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`);
      app.on("error", (error) => {
        console.log("Error: ", error);
        throw error;
      });

      app.listen(process.env.PORT, () => {
        console.log(`App is listening on port ${process.env.PORT}`);
      })

    } catch (error) {
      console.log("Error: ", error);
      throw error;
    }
  } )();
*/