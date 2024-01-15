const nodemailer = require("nodemailer");

async function sendMail(token, MAIL_TO) {
    const transporter = nodemailer.createTransport({
        host: process.env.HOST_MAIL,
        service: process.env.SERVICE_MAIL,
        secure: false,
        port: 465,
        tls: {
            ciphers: 'SSLv3'
        },
        auth: {
            user: process.env.SITE_MAIL,
            pass: process.env.SITE_MAIL_PW
        }
    });

    const mailData = await transporter.sendMail({
        from: process.env.SITE_MAIL,
        to: MAIL_TO,
        subject: `Reset Password Confirmation`,
        html: `<table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                    <td style="padding: 20px; display: flex; align-items: center; justify-content: center; height: 100vh; background-color: #f4f4f4;">
                        <table width="100%" cellspacing="0" cellpadding="0" style="background-color: #fff; border-radius: 8px; box-shadow: 0 0 10px rgba(0, 0, 0, 0.1); padding: 20px; text-align: center;">
                            <tr>
                                <td style="text-align: center;">
                                    <img src="https://thecouponhive.vercel.app/isologo.png" alt="The Coupon Hive Logo" style="width: 100px; height: 100px; margin-bottom: 20px;">
                                    <h2 style="color: #333; margin: 0; font-family: 'Arial', sans-serif;">The Coupon Hive</h2>
                                    <p style="margin-bottom: 20px; font-family: 'Arial', sans-serif;">This is an automatically generated email for password recovery. Please do not reply.</p>
                                    <p style="margin: 0 auto; width: 350px;"><a href="${process.env.NEXTAUTH_URL}/admin/reset-pass?authorized=${token}" style="text-decoration: none; display: inline-block;"><button style="background-color: #4caf50; color: #fff; padding: 10px; border: none; border-radius: 4px; cursor: pointer; width: 100%;">Reset Your Password</button></a></p>
                                </td>
                            </tr>
                        </table>
                    </td>
                </tr>
            </table>`
    });
    
    
    return mailData
}

module.exports = { sendMail }

/* const transporter = nodemailer.createTransport({
        host: process.env.HOST_MAIL,
        service: process.env.SERVICE_MAIL,
        secure: false,
        port: 465,
        // port: 587,
        tls: {
            ciphers: 'SSLv3'
        },
        auth: {
            user: process.env.SITE_MAIL,
            pass: process.env.SITE_MAIL_PW
        }
    });

    await new Promise((resolve, reject) => {
        // verify connection configuration
        transporter.verify(function (error, success) {
            if (error) {
                // console.log(error);
                reject(error);
            } else {
                // console.log("Server is ready to take our messages");
                resolve(success);
            }
        });
    });

    const mailData = {
        from: process.env.SITE_MAIL,
        to: MAIL_TO,
        subject: `Reset Password Confirmation`,
        html: `<table width="100%" cellspacing="0" cellpadding="0">
        <tr>
            <td style="font-family: Arial, sans-serif; background-color: #f4f4f4; margin: 0; padding: 0; display: flex; align-items: center; justify-content: center; height: 100vh;">
                <table width="300" cellspacing="0" cellpadding="0" style="background-color: #fff; border-radius: 8px; box-shadow: 0 0 10px rgba(0, 0, 0, 0.1); padding: 20px; text-align: center;">
                    <tr>
                        <td>
                            <h2 style="color: #333;">fulldealsusa.com</h2>
                            <p style="margin-bottom: 20px;">Este es un correo electrónico generado automáticamente para la recuperacion de contraseña, por favor no responda</p>
                            <p><a href="${process.env.NEXTAUTH_URL}/admin/reset-pass?authorized=${token}"><button style="background-color: #4caf50; color: #fff; padding: 10px; border: none; border-radius: 4px; cursor: pointer; width: 100%;">Reset Your Password</button></a></p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>`,
    };

    const data = await new Promise((resolve, reject) => {
        // send mail
        transporter.sendMail(mailData, (err, info) => {
            if (err) {
                // console.error(err);
                reject(err);
            } else {
                // console.log(info);
                resolve(info);
            }
        });
    });

    return data;
 */