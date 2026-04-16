import mongoose from "mongoose";
const SIZES = Object.freeze(["XS", "S", "M", "L", "XL", "XXL"]);
const VariantSchema = mongoose.Schema({
    productId: {
        type: mongoose.Schema.ObjectId,
        required: true,
    },
    color: {
        type: String,
        required: true,
    },
    size: {
        type: String,
        enum: SIZES,
        required: true,
    }

}, { timestamp: true });
export default mongoose.model("Variant", VariantSchema);
