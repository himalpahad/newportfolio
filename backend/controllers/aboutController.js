const About = require("../models/About.js");

exports.createAbout = async (req, res) => {
  try {
    const {
      name,
      title,
      bio,
      skills,
      email,
      phone,
      location,
      linkedin,
      github,
    } = req.body;

    const about = await About.create({
      name,
      title,
      bio,
      skills,
      email,
      phone,
      location,
      linkedin,
      github,
    });

    res.status(201).json({ message: "About saved", data: about });
  } catch (error) {
    console.error("Error creating About:", error);

    if (error.name === "SequelizeUniqueConstraintError") {
      return res.status(400).json({ message: "Email already exists" });
    }

    res.status(500).json({ message: "Server error" });
  }
};
