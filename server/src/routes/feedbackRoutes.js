import express from 'express'
import feedbackController from "../controllers/feedbackController.js"


const feedbackRoute=express.Router()

feedbackRoute.post("/addFeedback",feedbackController.addFeedback);
feedbackRoute.get("/feedbacks",feedbackController.getFeedbacks);
feedbackRoute.put("/feedbacks/:id", feedbackController.editFeedback);
feedbackRoute.delete("/feedbacks/:id", feedbackController.deleteFeedback);


export default feedbackRoute