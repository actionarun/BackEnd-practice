
import express from "express";
import { register, login } from "../controllers/authController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);

router.get("/profile", authMiddleware, (req, res) => {
    res.status(200).json({
        message: "Welcome to your profile",
        user: req.user
    });
});
//  - "/profile" – Profile API endpoint.
// - authMiddleware – First JWT token verify pannum.
// - req.user – Verified token-la irukkura user information.

export default router;
