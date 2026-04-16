import mongoose from "mongoose";

const RatingSchema = mongoose.Schema({
    productId: {
        type: mongoose.Schema.ObjectId,
        required: true,
    },
    stars: {
        type: Number,
        min: 0,
        max: 5,
        required: true
    },
    review: {
        type: String,
    }

}, { timestamp: true });
export default mongoose.model("Rating", RatingSchema);
