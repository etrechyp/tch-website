import connectDB from '/utils/connectDB'
import Store from '/models/store.model'
import jwt from 'jsonwebtoken'
import { getToken } from "next-auth/jwt"

const secret = process.env.NEXTAUTH_SECRET

export default async function handleRequest(req, res) {
    const { method, query, body } = req;
    const { pageNumber, pageSize, name, active } = query;
    pageNumber ? pageNumber : 1
    pageSize ? pageSize : 24

    connectDB()

    switch (method) {
        case 'GET':
            try {
                let filter = {};
                active === "true" && active !== undefined ? filter['isActive'] = true : ""

                name ? filter.name = { $regex: name, $options: 'i' } : ""

                const stores = await Store.find(filter)
                    .sort({ name: 1 })
                    .limit(Number(pageSize) * 1)
                    .skip((Number(pageNumber) - 1) * Number(pageSize))

                return res.status(200).json({ success: true, total: stores.length, page: pageNumber, data: stores });
            } catch (err) {
                return res.status(500).json({ success: false, message: err.message });
            }

        case 'POST':
            try {
                const token = await getToken({ req })
                if (token) {
                    const verify = jwt.verify(token?.access_token, secret)
                    if (verify && (verify.role === "admin" || verify.role === "super")) {
                        await Store.create(body);
                        return res.status(201).json({ success: true, message: "store created success" });
                    } else {
                        return res.status(401).json({ success: false, message: "permissions denied" });
                    }
                } else {
                    return res.status(401).json({ success: false, message: "Unauthorized" });
                }
            }
            catch (err) {
                return res.status(405).json({ success: false, message: err.message });
            }

        default:
            return res.status(400).json({ success: false, message: 'Not method provided' });
    }
}