import {
    Schema,
    model,
    models
} from "mongoose";

const storeSchema = new Schema({
    name: {
        type: String,
        required: [true, 'Please enter store name'],
        trim: true,
    },
    image: {
        type: String,
    },
    aff_link: {
        type: String,
        required: [true, 'Please enter store link'],
        match: [/^((http|https):\/\/)?(www.)?([a-zA-Z0-9@:%._\+~#=]{2,256}\.[a-zA-Z0-9()]{2,6})([a-zA-Z0-9()\/?&=]*)$/, 'Please enter a valid link']
    },
    isActive: {
        type: Boolean,
        default: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
});

export default models.Store || model('Store', storeSchema);
