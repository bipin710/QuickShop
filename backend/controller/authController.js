import User from "../model/userModel.js";
import validator from "validator";
import bcrypt from "bcryptjs";
import { genToken } from "../config/token.js";

// ********************** Signup Section **********************
export const registration = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existUser = await User.findOne({ email });
    if (existUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    if (!validator.isEmail(email)) {
      return res.status(400).json({ message: "Enter a valid Email" });
    }

    if (password.length < 8) {
      return res.status(400).json({ message: "Enter a strong password" });
    }

    const hashpassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashpassword });

    const token = await genToken(user._id);
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "Strict",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    return res.status(201).json(user);
  } catch (error) {
    console.log("registration error", error);
    return res.status(500).json({ message: `Registration error ${error}` });
  }
};

// ********************** Login Section **********************
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Incorrect password" });
    }

    const token = await genToken(user._id);
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "Strict",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    return res.status(201).json({ message: "Login successful" });
  } catch (error) {
    console.log("login error", error);
    return res.status(500).json({ message: `Login error ${error}` });
  }
};

// ********************** Logout Section **********************
export const logout = async (req, res) => {
  try {
    res.clearCookie("token");
    return res.status(201).json({ message: "Logout successful" });
  } catch (error) {
    console.log("logout error", error);
    return res.status(500).json({ message: `Logout error ${error}` });
  }
};

// ********************** Google Login Section **********************
export const googleLogin = async (req, res) => {
  try {
    let { name, email } = req.body;
    let user = await User.findOne({ email });
    if (!user) {
      user = await User.create({ name, email })
    }

    let token = await genToken(user._id);
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "Strict",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    return res.status(200).json(user);
  } catch (error) {
    console.log("google login error", error);
    return res.status(500).json({ message: `googleLogin error ${error}` });
  }
};
