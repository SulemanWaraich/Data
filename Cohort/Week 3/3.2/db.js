import mongoose from "mongoose";
// import { DB_NAME } from "../constants.js";

const connectDB = async () => {
  try {
    const connectionInstance = await mongoose.connect('mongodb://sulemanwaraich094:vasion123@cluster0-shard-00-00.1bqjj.mongodb.net:27017,cluster0-shard-00-01.1bqjj.mongodb.net:27017,cluster0-shard-00-02.1bqjj.mongodb.net:27017/userappnew?replicaSet=atlas-pobgge-shard-0&ssl=true&authSource=admin'); 
    console.log("\n MONGODB Connected !! DB Host:",connectionInstance.connection.host);
  } catch (error) {
    console.log("Error Connection Failed: ", error);
    process.exit(1);
  }
}

export default connectDB;