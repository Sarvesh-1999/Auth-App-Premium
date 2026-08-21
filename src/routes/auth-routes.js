import express from "express";
import { handleLogin, handleRegister , handleLogout } from "../controllers/auth-controllers.js";
import { authMiddleware } from "../middlewares/auth-middleware.js";

const router = express.Router();

router.post("/register", handleRegister);
router.post("/login", handleLogin);
router.post("/logout", authMiddleware, handleLogout)

export default router;
