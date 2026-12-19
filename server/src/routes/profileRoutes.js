import express from 'express'
import profileController from '../controllers/profileController.js'
import upload from "../middleware/uploadsMiddleware.js";


const profileRoute=express.Router();

profileRoute.post("/createFile", upload.single('file'), profileController.addFile);





export default profileRoute