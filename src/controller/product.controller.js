
import productModel from "../models/product.model.js";
class ProductsController
{
    getProducts = async (req, res) =>
    {
        try {
            const products = await productModel.aggregate([
                {
                    $match: {
                        isActive: true
                    }
                },
                {
                    $lookup: {
                        from: "productdetails",
                        localField: "_id",
                        foreignField: "productId",
                        as: "productdetails"
                    }
                },
                {
                    $unwind: {
                        path: "$productdetails",
                        preserveNullAndEmptyArrays: true
                    }
                },
                {
                    $lookup: {
                        from: "ratings",
                        localField: "_id",
                        foreignField: "productId",
                        as: "productRatings"
                    }
                },
                {
                    $group: {
                        _id: null,
                        products: { $push: "$$ROOT" },
                        docCount: { $sum: 1 }
                    }
                }, {
                    $project: {
                        _id: 0
                    }
                }
            ]);
            if (products) {
                return res.status(202).send({
                    success: true,
                    message: "product has been created successfully",
                    data: products[0]
                })
            }
            throw new Error("products are not found")
        } catch (error) {
            console.log(err);
            return res.send({
                success: false,
                message: error.message,
            })
        }




    }
}

export default new ProductsController