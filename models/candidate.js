import mongoose from "mongoose"

const candidateSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    party: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    mobile: {
        type: String,
        required: true
    },

    password: {
        type: String,
        required: true
    },

    voteCount: {
        type: Number,
        default: 0
    },

    createdAt: {
        type: Date,
        default: Date.now
    }

})

export default mongoose.model("Candidate", candidateSchema)