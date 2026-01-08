const jwt = require("jsonwebtoken");

const protect = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
        try {
            token = req.headers.authorization.split(" ")[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            // Assuming Admin model is needed to attach user, but simple ID attachment is fine based on original code
            req.adminId = decoded.id;
            return next();

        } catch (error) {
            return res.status(401).json({ success: false, message: 'Not authorized' });
        }
    }

    if (!token) {
        return res.status(401).json({ message: "Not authorized, no token" });
    }
};

module.exports = { protect };