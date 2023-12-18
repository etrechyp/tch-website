import connectDB from "/utils/connectDB";
import Category from "/models/category.model";
import jwt from 'jsonwebtoken'
import { getToken } from "next-auth/jwt"

const secret = process.env.SECRET

export default async function handleRequest(req, res) {
    const { method, body, query } = req;

    connectDB();

    switch (method) {
        case "GET":
            try {
                const category = await Category.find({ _id: query.id });
                return res.status(200).json({ success: true, message: "find success", category });
            } catch (err) {
                return res.status(500).json({ success: false, message: err.message });
            }

        case "PUT":
            try {
                const token = await getToken({ req })
                if (token) {
                    const verify = jwt.verify(token?.access_token, secret)
                    if (verify && (verify.role === "admin" || verify.role === "super")) {
                        const category = await Category.findByIdAndUpdate(
                            query.id,
                            body
                        );
                        return res.status(200).json({ success: true, message: "update category success", category });
                    } else {
                        return res.status(401).json({ success: false, message: "permissions denied" });
                    }
                } else {
                    return res.status(401).json({ success: false, message: "Unauthorized" });
                }
            } catch (err) {
                return res.status(500).json({ success: false, message: err.message });
            }
        case "DELETE":
            try {
                const token = await getToken({ req })
                if (token) {
                    const verify = jwt.verify(token?.access_token, secret)
                    if (verify && (verify.role === "admin" || verify.role === "super")) {
                        const category = await Category.findOneAndDelete({ _id: query.id });
                        return res.status(200).json({ success: true, message: "delete category success", category });
                    } else {
                        return res.status(401).json({ success: false, message: "permissions denied" });
                    }
                } else {
                    return res.status(401).json({ success: false, message: "Unauthorized" });
                }
            } catch (err) {
                return res.status(500).json({ success: false, message: err.message });
            }

        default:
            return res.status(500).json({ success: false, message: "method not provided" });

    }
}
