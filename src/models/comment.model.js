import mongoose from 'mongoose';

const commentSchema = new mongoose.Schema({
    user: {
        type: String,
        required: true
    },

    message: {
        type: String,
        required: true
    },

    dataCreated: {
        type: Date,
        default: Date.now
    },

    likes: {
        type: Number,
        default: 0
    }
}, {
    _id: false
})

export default commentSchema;