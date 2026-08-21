import jwt from "jsonwebtoken";
import SessionModel from "../models/session-model.js";

export async function authMiddleware(req, res, next) {
  try {
    const token = req.headers.authorization.split(" ")[1];
    console.log(token);

    if (!token) {
      return res.status(400).json({
        success: false,
        message: "Token required! please login first",
      });
    }

    const decodedUserData = jwt.verify(token, process.env.JWT_SECRET);
    // console.log(decodedUserData); // { id: '6a87c1aed976716be2472a77', iat: 1787282058, exp: 1789874058 }

    const session = await SessionModel.findOne({ userId: decodedUserData.id });

    if (!session) {
      return res.status(400).json({
        success: false,
        message: "User not found OR session expired",
      });
    }

    req.userInfo = decodedUserData.id;

    next();
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Access denied",
    });
  }
}
