import nodemailer from "nodemailer";
import ENVIRONMENT from "./environment.config.js";

const meilerTransporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: ENVIRONMENT.GMAIL_USERNAME,
            pass: ENVIRONMENT.GMAIL_PASSWORD
        }
    }
)

export default meilerTransporter;