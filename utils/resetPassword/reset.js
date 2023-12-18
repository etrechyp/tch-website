import jwt from "jsonwebtoken"
const secret = process.env.SECRET

async function resetPassword(user) {
    const token = jwt.sign({
        id: user._id,
        email: user.email,
        changePassword: true
    }, secret, { expiresIn: '1h' })

    return token
}

module.exports = { resetPassword }