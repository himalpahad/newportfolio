const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db.js");

const User = sequelize.define(
  "User",
  {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    tableName: "users",
    timestamps: true,
  }
);

// Sync table
sequelize.sync({ alter: true })
  .then(() => console.log("User table synced"))
  .catch((err) => console.error("Error syncing User table:", err));

module.exports = User;


//what does this file does?
//this file tells sequelize how a user table should look in the database
//it defines what column the table as, it types and rules

//const{Datatypes} = require("sequelize"); imports datatypes from sequelize, datattypes means types off each column like string,number,data

//name:{
// type: DataTypes.STRINg
//allowNULL= False
//}