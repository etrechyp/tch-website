import connectDB from "/utils/connectDB";
import Store from "/models/store.model";
import jwt from 'jsonwebtoken'
import { getToken } from "next-auth/jwt"

const secret = process.env.SECRET

export default async function handleRequest(req, res) {
    const { method, query, body } = req;

    connectDB();

    switch (method) {
        case "GET":
            try {
                const store = await Store.findOne({ _id: query.id });
                return res.status(200).json({ success: true, message: "store find success", store });
            } catch (err) {
                return res.status(500).json({ success: false, message: err.message });
            }

        case "PUT":
            try {
                const token = await getToken({ req })
                if (token) {
                    const verify = jwt.verify(token?.access_token, secret)
                    if (verify && (verify.role === "admin" || verify.role === "super")) {
                        const store = await Store.findByIdAndUpdate({ _id: query.id }, JSON.parse(body));
                        return res.status(200).json({ success: true, message: "store update success", store });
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
                        const store = await Store.findOneAndDelete({ _id: query.id });
                        return res.status(200).json({ success: true, message: "delete success", store });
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
            return res.status(400).json({ success: false, message: "Not method provided" });
    }
}
