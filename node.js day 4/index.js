import express from 'express';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import "dotenv/config";

const app = express();
app.use(express.json()); // Middleware to parse JSON request bodies
app.use("/userlogin", authRoutes); // Use the authRoutes for /auth endpoint
await connectDB();
app.get('/', (req, res) => {
  res.send('nodejs day 4');
});
app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});