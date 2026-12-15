import Feedback from "../models/FeedBack.js"

const feedbackController = {
    addFeedback: async (req, res) => {
        try {
            const { name, email, message } = req.body
            await Feedback.insertOne({
                name,
                email,
                message
            });
            res.send({ message: "Feedback recorded successfully" });
        } catch (error) {
            res.send({ message: "Feedback added", error });
            console.log(error)
        }
    },
    getFeedbacks: async (req, res) => {
        try {
            const feedbacks = await Feedback.find()
            res.send({ message: "Feedback fetching", feedbacks });

        } catch (error) {
            res.send({ message: error });
            console.log(error);
        }
    },
    editFeebbacks:async (req, res) => {
       const editfeedbacks=awit Feedback.findOne()
       res.send({})

    }
}
    

export default feedbackController