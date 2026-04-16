import express from "express";
import ProductsRouter from "./src/routes/product.router.js"
import ConnectMongoDb from "./src/configs/mongoDb.configs.js";
import "dotenv/config"
const App = express();

App.use(express.urlencoded());
App.use(express.json());

App.use("/api", ProductsRouter);

const PORT = process.env.PORT

App.listen(PORT, async (e) =>
{
    if (e) {
        console.log("some error occurred while creating server")
        process.exit(1);

    }
    await ConnectMongoDb()
    console.log("server id running on port:", PORT);
})