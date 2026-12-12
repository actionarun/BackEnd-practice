import express from 'express';
import connectDB from "./config/db.js";

const app =express();
await connectDB()
app.listen(3000,()=>{
    console.log("server is running on port 3000");
})

