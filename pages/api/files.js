import { S3 } from "aws-sdk";
import multer from "multer";
import sharp from "sharp";

const upload = multer();

const s3 = new S3({
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_KEY_ID,
    region: process.env.AWS_REGION,
});
const BUCKET_NAME = process.env.AWS_BUCKET_NAME;

export const config = {
    api: {
        bodyParser: false,
    },
};

const saveFileToS3 = async (file) => {
    const params = {
        Bucket: BUCKET_NAME,
        Key: file.originalname,
        Body: file.buffer,
    };

    return new Promise((resolve, reject) => {
        s3.upload(params, (err, data) => {
            if (err) {
                console.error(err);
                reject(err);
            }
            resolve(data);
        });
    });
};

const getFileFromS3 = async (key) => {
    const params = {
        Bucket: BUCKET_NAME,
        Key: key,
    };

    return new Promise((resolve, reject) => {
        s3.getObject(params, (err, data) => {
            if (err) {
                console.error(err);
                reject(err);
            }
            resolve(data);
        });
    });
};

const deleteFileFromS3 = async (key) => {
    const params = {
        Bucket: BUCKET_NAME,
        Key: key,
    };

    return new Promise((resolve, reject) => {
        s3.deleteObject(params, (err, data) => {
            if (err) {
                console.error(err);
                reject(err);
            }
            resolve(data);
        });
    });
};

export default async function handler(req, res) {
    const { method, query } = req

    switch (method) {
        case "POST":
            try {
                upload.array("file")(req, res, async (err) => {
                    if (err) {
                        console.error(err);
                        return res
                            .status(500)
                            .json({ success: false, message: err.message });
                    }

                    const files = req.files;

                    if (!files || files.length === 0) {
                        return res.status(400).json({
                            success: false,
                            message: "files not found",
                        });
                    }

                    const uploadedFiles = [];

                    for (const file of files) {
                        try {
                            const webpBuffer = await sharp(file.buffer)
                                .webp()
                                .toBuffer();
                            const webpFile = {
                                originalname: `${file.originalname.split(".")[0]
                                    }.webp`,
                                buffer: webpBuffer,
                            };

                            const uploadedFile = await saveFileToS3(webpFile);
                            uploadedFiles.push(uploadedFile);
                        } catch (error) {
                            console.error(
                                `Error uploading file ${file.originalname}:`,
                                error
                            );
                        }
                    }

                    return res.status(200).json({
                        success: true,
                        message: "files uploaded successfully",
                        uploadedFiles,
                    });
                });
            } catch (err) {
                return res.status(500).json({ success: false, message: err });
            }
            break;
        case "GET":
            try {
                const { key } = req.query;
                const resp = await getFileFromS3(key);
                return res.status(200).json({
                    success: true,
                    message: "file retrieved successfully",
                    file: resp,
                });
            } catch (err) {
                return res.status(500).json({ success: false, message: err });
            }

        case "DELETE":
            try {
                const { key } = query;
                const resp = await deleteFileFromS3(key);
                return res.status(200).json({
                    success: true,
                    message: "file deleted successfully",
                    file: resp,
                });
            } catch (err) {
                return res.status(500).json({ success: false, message: err });
            }

        default:
            return res.status(405).json({ success: false, message: "Not method provide" });
    }
}