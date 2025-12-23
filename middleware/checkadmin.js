const jwt = require("jsonwebtoken");
const UserModel = require("../modals/user");

const checkAdmin = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) return res.status(401).json({ success: false, message: "No token provided" });

    const decoded = jwt.verify(token, process.env.SECRET_KEY);
    const user = await UserModel.findById(decoded.userId);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });
    if (user.role !== "admin") return res.status(403).json({ success: false, message: "User is not admin" });

    req.user = user;
    next();
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};

module.exports = checkAdmin;
