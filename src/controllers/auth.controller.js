import crypto from 'crypto'
import db from "../models/index.js";
import { createUser, findUserByEmail } from "../repositories/user.repo.js";
import { generateResetToken } from "../utils/token.js";
import {generateToken} from '../config/jwt.js'
import {SendMail} from '../config/mail.js'

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await findUserByEmail(email);
    if (existingUser) {
      return res.status(409).json({ message: "User Already Exists" });
    }

    const user = await createUser({ name, email, password });

    const token = generateToken({ id: user.id, role: user.role });
    return res.status(201).json({
      message: "User registered successfully",
      token,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Registration Failed. Try Again" });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await findUserByEmail(email);

    if (!user) {
      return res.status(401).json({ message: "Invalid Credentials" });
    }
    const isMatch = await user.comparePassword(password);

    if (!isMatch)
      return res.status(401).json({ message: "Invalid Credentials" });

    const token = generateToken({ id: user.id, role: user.role });

    return res.json({
      message: "Login successful",
      token,
    });
    
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ message: " Unable to Login Successfully . Try Again" });
  }
};

export const forgotPassword = async (req ,res) => {
  try {
    const {email} = req.body;

    const user = await findUserByEmail(email);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const {rawToken , hashedToken} = generateResetToken()

    user.resetPasswordToken = hashedToken;
    user.resetPasswordExpires = Date.now() + 15*60*1000;
    await user.save();

    const resetLink = `${process.env.FRONTEND_URL}/reset-password/${rawToken}`;

    await SendMail({
      to: user.email,
      subject: "SwiftMart Password Reset",
      html: `
        <p>You requested a password reset.</p>
        <p>Click below to reset your password:</p>
        <a href="${resetLink}">${resetLink}</a>
        <p>This link expires in 15 minutes.</p>
      `,
    });

    return res.json({ message: "Password reset email sent" });

  } catch (error) {
    console.error(error);
    res.status(500).json({message:"Error Sending Reset Email"})
  }
}

export const resetPassword = async (req , res) => {
  try {
    const {token} = req.params;
    const {password} = req.body;
    
    const hashedToken = crypto.createHash('sha256')
    .update(token)
    .digest('hex');

    const user = await db.User.findOne({
      where : {
        resetPasswordToken : hashedToken,
        resetPasswordExpires : {[db.Sequelize.Op.gt] : Date.now()},
      }
    })

    if(!user) return res.status(400).json({message: "Invalid or Expired token"})

      user.password = password;
      user.resetPasswordToken = null;
      user.resetPasswordExpires = null

      await user.save();

      return res.json({ message: "Password reset successful" });


  } catch (error) {
    console.error(error)
    res.status(500).json({message : "Password Reset Failed"})
  }
}