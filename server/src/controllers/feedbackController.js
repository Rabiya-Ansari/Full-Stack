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
            console.log(error)
        }
    }
}

export default feedbackController