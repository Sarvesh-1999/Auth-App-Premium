import UserModel from "../models/user-model.js";
import SessionModel from "../models/session-model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const handleRegister = async (req, res) => {
  try {
    let { username, email, password, role } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "all input fields are required",
      });
    }

    const existingUser = await UserModel.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "user already exists",
      });
    }

    //!----------------> hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    //!-----------------> store user in Database
    const newUser = await UserModel.create({
      username,
      email,
      password: hashedPassword,
      role,
    });

    if (!newUser) {
      return res.status(400).json({
        success: false,
        message: "unable to register",
      });
    }

    res.status(201).json({
      success: true,
      message: "Registered successfully",
      data: newUser,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error,
    });
  }
};

export const handleLogin = async (req, res) => {
  try {
    let { email, password } = req.body;
    console.log({ email, password });

    let user = await UserModel.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found! please register first",
      });
    }

    let isPasswordMatched = await bcrypt.compare(password, user.password);

    if (!isPasswordMatched) {
      return res.status(404).json({
        success: false,
        message: "Password mismatched",
      });
    }

    // create a session
    await SessionModel.create({ userId: user._id });

    let token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "30d",
    });

    res.status(200).json({
      success: true,
      message: "Login successfully",
      token,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error,
    });
  }
};

export const handleLogout = async (req, res) => {
  try {
    let id = req.userInfo;

    await SessionModel.deleteOne({ userId: id });
    res.status(200).json({
      success: true,
      message: "logout successfully",
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error,
    });
  }
};
