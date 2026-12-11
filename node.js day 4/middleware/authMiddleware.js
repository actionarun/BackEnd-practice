import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(" ")[1];
        //req.headers.authorization → Authorization header-ah access pannum.
        //.split(" ") → Bearer and token-ah separate pannum.
        //[1] → Actual token-ah edukkum.

        if (!token) {
            return res.status(401).json({
                message: "Token not found"
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
       // - jwt.verify() → Token valid-ah irukka check pannum.
       // - token → User send panna token.
       // - process.env.JWT_SECRET → Token create pannumbodhu use panna same secret key.
       // - decoded → Token-la irukkura user information.

       req.user = decoded;
       next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
};


export default authMiddleware