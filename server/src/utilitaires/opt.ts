import { transporter } from "../config/nodemailer";


export async function sendOTPEmail(email: string, code: string) {
  await transporter.sendMail({
    from: `"KINDEARTH" <${process.env.SMTP_USER}>`,
    to: email,
    subject: "Votre code OTP",
    text: `Votre code OTP est : ${code}. Il expire dans 5 minutes.`,
  });
}

