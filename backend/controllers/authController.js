const bcrypt = require("bcrypt");
const User = require("../models/user.js");

exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({ message: "Email and password required" });

    // Find user in database
    const user = await User.findOne({ where: { email } });

    if (!user)
      return res.status(400).json({ message: "Invalid credentials" });

    // Compare passwords (assuming stored password is hashed)
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });

    // Login success (can return user info or JWT token)
    res.json({
      message: "Login successful",
      user: { id: user.id, name: user.name, email: user.email },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};



// bcrypt is a library used to safely store passwords. you never want to store plain text password in database. 
// if someone hacks your database all passwords are gone
// bcrypt hashes password which is likely turning a password into random fixed length string that can't be reversed..
//due to salting, even if two users have same password, their hashes looks different
//