import express from "express";

const router = express.Router();

router.post("/register", handleRegister);
router.post("/login", handleLogin);

export default router;
