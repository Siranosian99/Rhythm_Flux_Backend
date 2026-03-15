import express from "express";
import{ createAccount, loginUser, verifyEmail} from "../controllers/user_controller.js"

const router = express.Router();

router.post("/create", createAccount);
router.post("/login", loginUser);
router.post("/verify", verifyEmail);

// router.post("/login", loginAccount);
// router.post("/refresh", refreshTokenMethod);
// router.put("/users", authMiddleware,updateAccount);
// router.delete("/users/:id",authMiddleware ,deleteAccount);
export default router;