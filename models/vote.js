import mongoose from "mongoose"

const voteSchema = new mongoose.Schema({
    voter:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Voter"
    },
    candidate:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Candidate"
    }
})

export default mongoose.model("Vote", voteSchema)