import connectDB from "/utils/connectDB";
import User from "/models/user.model";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

import { sendMail, resetPassword } from '../utils'

const secret = process.env.NEXTAUTH_SECRET;
const salt = process.env.SALT;

export default async function ResetHandler(req, res) {
    const { method, body, query } = req

    connectDB();

    switch (method) {
        case "GET":
            try {
                if (query.authorized) {
                    const verify = jwt.verify(query.authorized, secret)
                    return res.status(200).json({ success: true, message: 'verify token success', verify });
                }
                else {
                    return res.status(404).json({ success: false, message: "not token provided" })
                }
            } catch (err) {
                return res.status(500).json({ success: false, message: err.message })
            }

        case "POST":
            try {
                const { email } = body;
                const user = await User.findOne({ email });

                if (user) {
                    const token = await resetPassword(user)
                    const resMail = await sendMail(token, user.email)
                    // console.log('resmail:', resMail)

                    return res.status(200).json({ success: true, message: 'We have sent you an email with the recovery link, please check your email', mail: resMail });
                } else {
                    return res.status(404).json({ success: false, message: "user no exist" })
                }
            } catch (error) {
                return res.status(500).json({ success: false, message: "someone error has ocurred", error })
            }

        case "PUT":
            try {
                if (query.authorized) {
                    //second validate
                    const { newPass, repeatPass } = body
                    if (newPass === repeatPass) {
                        const verify = jwt.verify(query.authorized, secret)
                        if (verify) {
                            const newPassEncrypt = bcrypt.hashSync(newPass, Number(salt));
                            const update = await User.findOneAndUpdate({ _id: verify.id }, { password: newPassEncrypt })

                            return res.status(200).json({ success: true, message: 'update password success', update });
                        } else {
                            return res.status(500).json({ success: false, message: "token error" })
                        }
                    } else {
                        return res.status(500).json({ success: false, message: "both password not equals" })
                    }
                } else {
                    return res.status(500).json({ success: false, message: "not authorized" })
                }
            } catch (err) {
                return res.status(500).json({ success: false, message: err.message })
            }

        default:
            return res.status(503).json({ success: false, message: "method undefined" })
    }
}