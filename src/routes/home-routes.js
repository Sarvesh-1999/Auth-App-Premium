import express from "express";
import { authMiddleware } from "../middlewares/auth-middleware.js";
const router = express.Router();

router.get("/", authMiddleware, (req, res) => {

  console.log("userInfo---->",req.userInfo);
  let userID = req.userInfo
  

  res.status(200).json({
    success: true,
    message: "Welcome to homePage",
    userID
  });
});

export default router;
