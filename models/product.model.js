import { Schema, model, models } from "mongoose";

const productSchema = new Schema({
    pid: {
        type: String,
        unique: true,
        trim: true
    },
    name: {
        type: String,
        required: [true, "Please enter product name"],
        trim: true,
    },
    price: {
        type: Number,
        default: 0.0,
    },
    sitePrice: {
        type: Number,
        default: 0.0,
    },
    description: {
        type: String,
        default: "",
    },
    aff_link: {
        type: String,
        required: [true, "Please enter product link"],
    },
    promoCode: {
        type: String,
        default: "",
    },
    images: [
        {
            type: String,
            default: "",
        }
    ],
    store: {
        type: Schema.Types.ObjectId,
        ref: "Store"
    },
    isExpired: {
        type: Boolean,
        default: false,
    },
    isActive: {
        type: Boolean,
        default: true,
    },
    category: {
        type: Schema.Types.ObjectId,
        ref: "Category"
    },
    createdBy: {
        type: String
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

export default models.Product || model("Product", productSchema);
