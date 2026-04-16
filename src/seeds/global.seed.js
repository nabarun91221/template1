
import ConnectMongoDb from "../configs/mongoDb.configs.js";
import productModel from "../models/product.model.js";
import productDetailModel from "../models/productDetail.model.js";
import ratingModel from "../models/rating.model.js";
import variantsModel from "../models/variants.model.js";
import mongoose from "mongoose";

await ConnectMongoDb();

const InsertTheDummyData = async () =>
{
    const session = await mongoose.startSession();
    try {
        session.startTransaction();
        const products = await productModel.create([
            {
                name: "iphone 17",
                slug: "ip17",
                price: 90000,
            },
            {
                name: "iphone 17 pro",
                slug: "ip17pr",
                price: 90000,
            }
        ])
        if (products) {
            for (let product of products) {
                await productDetailModel.create({
                    productId: product._id,
                    description: `this is the description for ${product.name}`
                })

                await variantsModel.create([
                    {
                        productId: product._id,
                        color: "white",
                        size: "L"
                    },
                    {
                        productId: product._id,
                        color: "black",
                        size: "L"
                    },
                    {
                        productId: product._id,
                        color: "lavender",
                        size: "L"
                    }
                ]);

                await ratingModel.create([
                    {
                        productId: product._id,
                        stars: Math.floor(Math.random(5)),
                        review: `user x rated this: ${product.name}`

                    },
                    {
                        productId: product._id,
                        stars: Math.floor(Math.random(5)),
                        review: `user y rated this: ${product.name}`

                    },
                    {
                        productId: product._id,
                        stars: Math.floor(Math.random(5)),
                        review: `user z rated this: ${product.name}`

                    },
                ])

            }
        }
        await session.commitTransaction();
        console.log("Seeds are planted in the DB")
    } catch (error) {
        await session.abortTransaction();
        console.log(error)
    } finally {
        session.endSession();
        process.exit(1);
    }

}

await InsertTheDummyData();
