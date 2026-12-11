
import express from "express";
import { register, login } from "../controllers/authController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);

router.get(
    "/admin",
    authMiddleware,
    roleMiddleware("admin"),
    (req, res) => {
        res.status(200).json({
            message: "Welcome Admin!"
        });
    }
);
//  - "/profile" – Profile API endpoint.
// - authMiddleware – First JWT token verify pannum.
// - req.user – Verified token-la irukkura user information.

export default router;
