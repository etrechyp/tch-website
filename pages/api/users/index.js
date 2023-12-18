import connectDB from "/utils/connectDB";
import User from "/models/user.model";
import bcrypt from "bcrypt"
import jwt from 'jsonwebtoken'
import { getToken } from "next-auth/jwt"

const salt = process.env.SALT
const secret = process.env.SECRET

export default async function CreateUserApi(req, res) {
    const { method, body, query } = req;
    const { pageNumber, pageSize, active } = query
    pageNumber ? pageNumber : 1
    pageSize ? pageSize : 24

    connectDB();

    switch (method) {
        case 'GET':
            try {
                let filter = {};
                active === "true" && active !== undefined ? filter['isActive'] = true : ""
                if (query.get) {
                    if (query.get === "one") {
                        if (query.email) {
                            filter['email'] = query.email
                            const user = await User.findOne(filter);
                            if (user) {
                                return res.status(200).json({ success: true, message: "user found success", code: 200, user });
                            } else {
                                return res.status(404).json({ success: false, message: "user not found", code: 404 });
                            }
                        } else {
                            return res.status(404).json({ success: false, message: "username not provided", code: 404 });
                        }
                    } else if (query.get === "all") {
                        const users = await User.find(filter)
                            .sort({ createdAt: -1 })
                            .limit(Number(pageSize) * 1)
                            .skip((Number(pageNumber) - 1) * Number(pageSize))

                        const total = await User.countDocuments(filter)

                        return res.status(200).json({ success: true, total, data: users });
                    }
                } else {
                    return res.status(400).json({ success: false, message: "bad query request", code: 400 });
                }
            } catch (err) {
                return res.status(500).json({ success: false, message: err.message });
            }

        case 'POST':
            try {
                const token = await getToken({ req })
                if (token) {
                    const verify = jwt.verify(token?.access_token, secret)
                    if (verify) {
                        const currentRole = verify?.role
                        if (currentRole === "super") {
                            let { firstName, lastName, email, password, role } = body;
                            let exist = await User.findOne({ email });

                            if (exist) {
                                return res.status(301).json({ success: false, message: "user already exists", code: 301 });
                            } else {
                                if (password.length < 6) {
                                    return res.status(301).json({ success: false, message: "password must be at least 6 characters", code: 301 });
                                }

                                let hash = bcrypt.hashSync(password, Number(salt));
                                let newUser = {
                                    firstName,
                                    lastName,
                                    email,
                                    password: hash,
                                    role: role
                                };

                                await User.create(newUser);
                                return res.status(201).json({ success: true, message: 'user created', code: 201 });
                            }
                        }
                        if (currentRole === "admin") {
                            let { firstName, lastName, email, password, role } = body;
                            let exist = await User.findOne({ email });

                            if (exist) {
                                return res.status(301).json({ success: false, message: "user already exists", code: 301 });
                            } else {
                                if (password.length < 6) {
                                    return res.status(301).json({ success: false, message: "password must be at least 6 characters", code: 301 });
                                }

                                let hash = bcrypt.hashSync(password, Number(salt));
                                let newUser = {
                                    firstName,
                                    lastName,
                                    email,
                                    password: hash,
                                    role: role === "super" ? "user" : role
                                };

                                await User.create(newUser);
                                return res.status(201).json({ success: true, message: 'user created', code: 201 });
                            }
                        }
                        return res.status(401).json({ success: false, message: "permissions denied" });
                    } else {
                        return res.status(401).json({ success: false, message: "Invalid token" });
                    }
                } else {
                    return res.status(401).json({ success: false, message: "Unauthorized" });
                }

            } catch (err) {
                console.error("Error: ", err);
                return res.status(500).json({ success: false, message: err.message });
            }


        default:
            return res.status(405).json({ success: false, message: "Not method provide" });
    }
}
