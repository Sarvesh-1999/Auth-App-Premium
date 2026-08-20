import UserModel from "../models/user-model.js";
import bcrypt from "bcrypt";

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
    const newUser = await UserModel.create({ username, email, password : hashedPassword, role });

    if (!newUser) {
      return res.status(400).json({
        success: false,
        message: "unable to register",
      });
    }

    res.status(201).json({
      success: true,
      message: "Registered successfully",
      data: newUser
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
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error,
    });
  }
};
