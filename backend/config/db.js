const { Sequelize } = require("sequelize");

// MySQL connection
const sequelize = new Sequelize("myapp", "root", "", {
  host: "localhost",
  dialect: "mysql",
  logging: false,
});

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Database connected successfully!");
  } catch (error) {
    console.error("❌ Database connection failed:", error);
  }
};

module.exports = { sequelize, connectDB };



//sequelize.authenticate means checks if connection works
//Sequelize is a tool that helps you to interact with sql database using sql database instead of raw sql queries
//const sequlize = new sequelize() means creating a new connection

