import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import connectDb from './config/db.js';
import feedbackRoute from './routes/feedbackRoutes.js';
import profileRoute from './routes/profileRoutes.js';

const app = express();
dotenv.config()
app.use(cors())
app.use(express.json())
connectDb()



app.use(feedbackRoute)

app.use(profileRoute)

app.listen(process.env.PORT, () => {
    console.log(`Server running on Port http://localhost:${process.env.PORT}`);
})