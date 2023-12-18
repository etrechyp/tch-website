import {
    Schema,
    model,
    models
} from "mongoose";

const categorySchema = new Schema({
    name: {
        type: String,
        required: [true, 'Please enter category name'],
        trim: true,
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

export default models.Category || model('Category', categorySchema);
