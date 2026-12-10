import express from 'express';
import connectDB from './config/db.js';

const app = express();
await connectDB();
app.get('/', (req, res) => {
  res.send('nodejs day 4');
});
app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});