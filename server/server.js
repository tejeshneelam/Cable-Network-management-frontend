import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';
import lcoRoutes from './routes/lcoRoutes.js';

dotenv.config();
const app = express();

// ✅ Allow frontend from Render (AND localhost during development)
app.use(cors({
  origin: [
    'http://localhost:3000',        // local frontend
    'https://your-frontend.onrender.com' // 🔥 change to your real Render frontend URL
  ],
  credentials: true
}));

app.use(express.json());

// ✅ MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("MongoDB connection failed", err));

// Routes
app.use('/api', authRoutes);
app.use('/api/lco', lcoRoutes);

// ✅ FIXED FOR RENDER — DO NOT HARD-CODE THE PORT
const port = process.env.PORT || 5001;

app.listen(port, "0.0.0.0", () => {
  console.log(`Server running on port ${port}`);
});
