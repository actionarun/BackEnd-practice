import connectDB from "./config/db.js";
import express from "express";
import studentRoutes from "./routes/studentRoutes.js";

await connectDB();

const app = express();
app.use(express.json());
app.use("/students", studentRoutes);
app.listen(3000, () => {
    console.log("Server is listening on port 3000...");
})
