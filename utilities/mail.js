import nodemailer from 'nodemailer';
import 'dotenv/config';
import ejs from 'ejs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


// Email Transporter
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});


// Send Winner Email
const sendWinnerEmail = async (email, name, party, voteCount) => {

    try {

        // Render EJS template
        const html = await ejs.renderFile(
            path.join(__dirname, '../templates/voteWinnerEmail.ejs'),
            { name, party, voteCount }
        );

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: email,
            subject: '🏆 Election Result - Congratulations!',
            html: html
        };

        return await transporter.sendMail(mailOptions);

    } catch (error) {

        console.error("Email rendering failed:", error);
        throw error;

    }

};

export { sendWinnerEmail };