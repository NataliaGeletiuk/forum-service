import {Schema, model, Types} from 'mongoose';
import CommentSchema from './comment.model.js';

const postSchema = new Schema({
    _id:{
        type: String,
        required: true,
        default: () => new Types.ObjectId().toHexString(), // если нет ID то вызывай эту функцию
    },

    title: {
        type: String,
        required: true
    },

    content: {
        type: String,
        required: true
    },

    author: {
        type: String,
        required: true
    },

    dateCreated: {
        type: Date,
        default: Date.now
    },

    tags: {
        type: [String],
        default: [],

    },

    likes: {
        type: Number,
        default: 0,
    },

    comments: {
        type: [CommentSchema],
        default: []
    }
},{
    versionKey: false,
    toJSON: {
        transform: (doc, ret) => {
            ret.id = doc._id;
            delete ret._id;
            ret.dateCreated = doc.dateCreated.toISOString().slice(0,19);
           }
    },


});

export default  model('PostModel', postSchema, 'posts');