import mongoose from "mongoose";
import "dotenv/config"
const mongoUrl = process.env.MONGO_URL

const ConnectMongoDb = async () =>
{
    try {
        if (!mongoUrl) throw new Error("The mongo url is not found in the .env file");
        const connection = await mongoose.connect(mongoUrl);
        console.log(`mongoDb is connected, ${connection}`);
    } catch (error) {
        console.log(error);
        process.exit(1);
    }
}
export default ConnectMongoDb;