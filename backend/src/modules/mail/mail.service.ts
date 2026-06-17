import { Injectable } from "@nestjs/common";
import * as nodemailer from "nodemailer";

@Injectable()
export class MailService {
  private transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true, // true only for 465, false for 587
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS, // Gmail App Password
    },
  });

  async sendOtpEmail(email: string, otp: string) {
    try {
      await this.transporter.sendMail({
        from: `"Social App" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: "Your OTP Verification Code",
        html: `
          <div style="font-family: Arial, sans-serif;">
            <h2>Email Verification</h2>
            <p>Your OTP code is:</p>
            <h1 style="letter-spacing: 4px;">${otp}</h1>
            <p>This OTP will expire in <b>5 minutes</b>.</p>
          </div>
        `,
      });

      console.log("OTP email sent successfully to:", email);
    } catch (error) {
      console.error("Email sending failed:", error);
      throw new Error("Failed to send OTP email");
    }
  }
}