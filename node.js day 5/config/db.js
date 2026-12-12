import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/day5")
    console.log("mongodb connected")
  }catch (error) {
    console.log(`Error: ${error.message}`);
   }
};

export default connectDB;
