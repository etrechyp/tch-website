import connectDB from "/utils/connectDB";
import Product from "/models/product.model";
import jwt from 'jsonwebtoken'
import { getToken } from "next-auth/jwt"
import { sendToFacebook, sendToInstagram, sendToTelegram } from '../utils'

const secret = process.env.SECRET

export default async function handleRequest(req, res) {
    const { method, query, body } = req;
    const { pageNumber, pageSize, name, category, store, active } = query;
    pageNumber ? pageNumber : 1
    pageSize ? pageSize : 24

    connectDB();

    switch (method) {
        case "GET":
            try {
                if (query.getAll && query.getAll === "true") {
                    const all_data = await Product.find({ isActive: true })
                        .sort({ createdAt: -1 })
                        .limit(5000)

                    if (all_data) {
                        return res.status(200).json({ success: true, total: all_data.length, data: all_data });
                    }
                }

                let filter = {};
                active === "true" && active !== undefined ? filter['isActive'] = true : ""

                store ? filter["store_details.name"] = { $regex: store, $options: 'i' } : ""

                category ? filter["category_details.name"] = { $regex: category, $options: 'i' } : ""

                name ? filter["name"] = name : ""

                const data = await Product.aggregate([
                    {
                        $lookup: {
                            from: "stores",
                            localField: "store",
                            foreignField: "_id",
                            as: "store_details"
                        }
                    },
                    {
                        $lookup: {
                            from: "categories",
                            localField: "category",
                            foreignField: "_id",
                            as: "category_details"
                        }
                    },
                    { $match: filter },
                    { $sort: { createdAt: -1 } },
                    { $skip: (Number(pageNumber) - 1) * Number(pageSize) },
                    { $limit: Number(pageSize) * 1 }
                ])

                return res.status(200).json({ success: true, total: data.length, page: pageNumber, data });
            } catch (err) {
                return res.status(500).json({ success: false, error: err.message });
            }

        case "POST":
            try {
                const token = await getToken({ req })
                if (token) {
                    const verify = jwt.verify(token?.access_token, secret)
                    if (verify) {
                        let post = await Product.create(body);
                        //send red social
                        if (post['isActive'] === true) {
                            // await sendToTelegram(post)
                            // await sendToFacebook(post)
                            //await sendToInstagram(post)
                        }
                        return res.status(201).json({ success: true, message: "product created success" });
                    } else {
                        return res.status(404).json({ success: false, message: "Token error" });
                    }
                } else {
                    return res.status(401).json({ success: false, message: "Unauthorized" });
                }

            } catch (err) {
                console.log(err)
                return res.status(400).json({ success: false, message: err.message, err });
            }

        default:
            return res.status(500).json({ success: false, message: "Not method provided" });
    }
}
