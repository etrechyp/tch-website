import connectDB from '/utils/connectDB';
import User from '/models/user.model';
import bcrypt from "bcrypt";
import jwt from 'jsonwebtoken'
import { getToken } from "next-auth/jwt"

const secret = process.env.NEXTAUTH_SECRET
const salt = process.env.SALT

export default async function handleRequest(req, res) {
    const { method, query, body } = req
    
    connectDB();

    switch (method) {
        case 'PUT':
            try {
                const token = await getToken({ req })
                if (token) {
                    const verify = jwt.verify(token?.access_token, secret)
                    let update = JSON.parse(body)

                    if (verify && update["role"] && verify["role"] === "user") {
                        return res.status(401).json({ success: false, message: "only user admin can edit role" });
                    } else {
                        if ((verify && verify.role === "admin") || (verify && verify.email === update['email'])) {
                            const user = await User.findOne({ _id: query.id });
                            if (user) {
                                if (update.password && typeof update.password !== undefined) {
                                    if (update.password.length < 6) {
                                        return res.status(301).json({ success: false, message: "password must be at least 6 characters", code: 301 });
                                    }

                                    update['firstName'] ? "" : delete update['firstName']
                                    update['lastName'] ? "" : delete update['lastName']
                                    update['role'] ? "" : delete update['role']

                                    const hash = bcrypt.hashSync(update.password, parseInt(salt));
                                    update.password = hash

                                    const update_result = await User.findOneAndUpdate({ _id: query.id }, update, { new: true });
                                    return res.status(200).json({ success: true, message: "edit user success", code: 200, data: update_result });
                                } else {
                                    update['firstName'] ? "" : delete update['firstName']
                                    update['lastName'] ? "" : delete update['lastName']
                                    update['role'] ? "" : delete update['role']
                                    delete update['password']

                                    const update_result = await User.findOneAndUpdate({ _id: query.id }, update, { new: true });
                                    return res.status(200).json({ success: true, message: "edit user success", code: 200, data: update_result });
                                }
                            } else {
                                return res.status(404).json({ success: false, message: "not exist this user", code: 404 });
                            }
                        } else {
                            return res.status(401).json({ success: false, message: "permissions denied" });
                        }
                    }
                } else {
                    return res.status(401).json({ success: false, message: "Unauthorized" });
                }
            } catch (err) {
                return res.status(500).json({ success: false, message: err });
            }

        case 'DELETE':
            try {
                const token = await getToken({ req })
                if (token) {
                    const verify = jwt.verify(token?.access_token, secret)
                    if (verify && verify.role === "admin") {
                        const user = await User.findOneAndDelete({ _id: query.id });
                        if (user) {
                            return res.status(200).json({ success: true, message: "user delete success", code: 200 });
                        } else {
                            return res.status(404).json({ success: false, message: "user delete error", code: 404 });
                        }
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
            return res.status(405).json({ success: false, message: 'Not method provided' });
    }
};