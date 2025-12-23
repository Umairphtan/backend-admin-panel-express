const UserModel = require("../modals/user");

// Function to get all users
const getUsers = async (req, res) => {
  try {
    const users = await UserModel.find();
    res.json({ success: true, totalUsers: users.length, users });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};


module.exports = { getUsers };
