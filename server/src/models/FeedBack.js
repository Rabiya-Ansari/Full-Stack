import mongoose from 'mongoose'

const FeedbackDesign= new mongoose.Schema({
    name:{
        type:String,
        require:true
    },
     email:{
        type:String,
        require:true
    },
     message:{
        type:String,
        require:true
    }
})

const Feedback=mongoose.model("Feedback",FeedbackDesign)
export default Feedback