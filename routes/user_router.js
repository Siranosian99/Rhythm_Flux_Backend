import express from "express";
import{ createAccount, getUser, loginUser, refreshToken, verifyEmail} from "../controllers/user_controller.js"
import { authMiddleware } from "../middlewares/token_middleware.js";

const router = express.Router();

router.post("/create", createAccount);
router.post("/login", loginUser);
router.post("/login", loginUser);
router.get("/verify", verifyEmail);
router.get("/me",authMiddleware, getUser);
router.post("/refresh", refreshToken);

// router.post("/login", loginAccount);
// router.post("/refresh", refreshTokenMethod);
// router.put("/users", authMiddleware,updateAccount);
// router.delete("/users/:id",authMiddleware ,deleteAccount);
export default router;