const User = require("../models/User");
const bcrypt = require("bcryptjs");

// Email regex
const isValidEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

// Password strength
const isStrongPassword = (password) => {
  return /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{6,}$/.test(password);
};

exports.signup = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!isValidEmail(email))
      return res.status(400).json({ msg: "Invalid email" });

    if (!isStrongPassword(password))
      return res.status(400).json({
        msg: "Password must contain uppercase, number, special character"
      });

    // Check user
    const existing = await User.findOne({ email });
    if (existing)
      return res.status(400).json({ msg: "User already exists" });

    // Hash password
    const hashed = await bcrypt.hash(password, 10);

    const user = new User({ email, password: hashed });
    await user.save();

    res.json({ msg: "Signup successful" });

  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};