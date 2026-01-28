import nodemailer from "nodemailer";
import OTP from "../models/otpModel.js";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "",
    pass: "",
  },
});

export async function sendOtpService(email) {
  try {
    const otp = Math.floor(1000 + Math.random() * 9000).toString();

    await OTP.findOneAndUpdate(
      { email: email },
      { otp, createdAt: new Date() },
      { upsert: true },
    );

    await transporter.sendMail({
      from: `"khalid bin" <>`,
      to: email,
      subject: "Your OTP Code",
      html: `<h2>Your OTP is ${otp}</h2>`,
    });

    return { success: true, message: "OTP sent" };
  } catch (err) {
    console.error(err);
    return { success: false, message: "Something went wrong sending OTP" };
  }
}
