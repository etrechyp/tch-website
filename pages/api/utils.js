import { sendMail } from "/utils/mailControl/sendMail";
import { resetPassword } from "/utils/resetPassword/reset"
import { sendToFacebook, sendToInstagram, sendToTelegram } from "/utils/socialMedia/socialMedia"

module.exports = { sendMail, resetPassword, sendToFacebook, sendToInstagram, sendToTelegram }