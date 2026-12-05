import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import connectDb from './config/db.js';

const app=express();
dotenv.config()
connectDb()

app.use(cors())
app.use(express.json())



app.listen(process.env.PORT,()=>{
    console.log(`Server running on Port http://localhost:${process.env.PORT}`);
})