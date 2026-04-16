import mongoose from "mongoose";

const productDetailsSchema = mongoose.Schema({
    productId: {
        type: mongoose.Schema.ObjectId,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },

}, { timestamp: true });
export default mongoose.model("ProductDetail", productDetailsSchema);
