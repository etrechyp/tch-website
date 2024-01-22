import connectDB from "/utils/connectDB";
import Product from "/models/product.model";
import Category from "/models/category.model";
import Store from "/models/store.model";
import queryString from "query-string";
import jwt from 'jsonwebtoken'
import { getToken } from "next-auth/jwt"

const secret = process.env.NEXTAUTH_SECRET

export default async function handleRequest(req, res) {
    const { method, query, body } = req;
    
    connectDB();

    switch (method) {
        case "GET":
            try {
                const product = await Product.findOne({ pid: query.id })
                    .populate("store", "_id name image")
                    .populate("category", "_id name");

                return res.status(200).json({ success: true, message: "search product success", product });
            } catch (err) {
                return res.status(500).json({ success: false, message: err.message, code: 500 });
            }

        case "PUT":
            try {
                const token = await getToken({ req })
                if (token) {
                    const verify = jwt.verify(token?.access_token, secret)
                    if (verify) {
                        const product = await Product.findByIdAndUpdate({ pid: query.id }, body, { new: true })
                            .populate("store", "_id name")
                            .populate("category", "_id name");

                        return res.status(200).json({ success: true, message: "Product updated", product });
                    } else {
                        return res.status(404).json({ success: false, message: "invalid token" });
                    }
                } else {
                    return res.status(401).json({ success: false, message: "Unauthorized" });
                }
            } catch (err) {
                return res.status(500).json({ success: false, message: err.message, code: 500 });
            }

        case "DELETE":
            try {
                const token = await getToken({ req })
                if (token) {
                    const verify = jwt.verify(token?.access_token, secret)

                    if (verify) {
                        const { imgURL, id } = query
                        if (typeof imgURL !== undefined || imgURL !== "") {
                            let keySplit = String(imgURL).split('https://fulldeals.s3.amazonaws.com/')

                            fetch(`${process.env.NEXTAUTH_URL}/api/files?${queryString.stringify({ key: keySplit[1] })}`, { method: "DELETE" })
                                .then(res => res.json())
                                .then(res => {
                                    if (res.success) { console.log(res.message) }
                                })
                        }
                        const deleted = await Product.findOneAndDelete({ pid: id });

                        return res.status(200).json({ success: true, message: "Product deleted", code: 200, deleted });
                    } else {
                        return res.status(404).json({ success: false, message: "Token error" });
                    }
                } else {
                    return res.status(401).json({ success: false, message: "Unauthorized" });
                }

            } catch (err) {
                return res.status(500).json({ success: false, message: err, code: 500 });
            }

        default:
            return res.status(500).json({ success: false, message: "not method provided", code: 500 });
    }
}
