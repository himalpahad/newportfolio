const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db.js");

const About = sequelize.define(
  "About",
  {
    name: { type: DataTypes.STRING, allowNull: false },
    title: DataTypes.STRING,
    bio: DataTypes.TEXT,
    skills: DataTypes.STRING,
    email: { type: DataTypes.STRING, unique: true },
    phone: DataTypes.STRING,
    location: DataTypes.STRING,
    linkedin: DataTypes.STRING,
    github: DataTypes.STRING,
  },
  {
    tableName: "about",     // exact table name
    freezeTableName: true,  // prevent Sequelize from pluralizing
    timestamps: true,         //time stamps true vayera its createing createdat , updated at
  }
);

module.exports = About;
