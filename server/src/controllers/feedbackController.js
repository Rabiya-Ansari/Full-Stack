import Feedback from "../models/Feedback.js";

const feedbackController = {
    addFeedback: async (req, res) => {
        try {
            const { name, email, message } = req.body;
            await Feedback.create({
                name,
                email,
                message
            });

            res.send({ message: "Feedback recorded successfully" });
        }
        catch (err) {
            console.log(err);
            res.send({ message: err });
        }
    },

    getFeedbacks: async (req, res) => {
        try {
            const feedbacks = await Feedback.find();
            res.send({ message: "Feedbacks Fetching...", feedbacks });
        }
        catch (err) {
            console.log(err);
            res.send({ message: err });
        }
    },

    editFeedback: async (req, res) => {
        try {
            const { name, email, message } = req.body;
            await Feedback.updateOne(
                { _id: req.params.id },
                {
                    $set: {
                        name,
                        email,
                        message
                    }
                }
            );

            res.send({ message: "Feedback updated successfully" });
        }
        catch (err) {
            console.log(err);
            res.send({ message: err });
        }
    },
    deleteFeedback: async (req, res) => {
        try {
            await Feedback.deleteOne({ _id: req.params.id });
            res.send({ message: "Feedback deleted successfully" });
        }
        catch (err) {
            console.log(err);
            res.send({ message: err });
        }
    }
};

export default feedbackController;
