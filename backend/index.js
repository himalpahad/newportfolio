

// //express helps you to create a backend srver easily in node.js
// //sequlize is a tool that helps node.js connect and work with database
// //app is your server object
// //app.use(express.JSON()); this allows your server to accept and use json data
// //root is your mysql username
// //asyn function coonectDB(){ }it creates a function to connect database
// //try block attempts connection
// //await sqeuelize.authenticate();  this linea ctually connects to mysql
// //app.Listen(PORT, ()=>) { this line starts the server

// //this code does three things :
// //starts an express server
// //connects node js to mysql using sequelize
// //using route to test server
const express = require("express");
const aboutRoutes = require("./routes/about");
const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("App working fine!");
});

// Routes
app.use("/", aboutRoutes);
app.use("/", userRoutes);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});







//const{connectDB, Sequelize}= require("./config/db.js");
//connectDB connects with database, Sequelize interacts with database.
//middleware means connecting 2 codes, interaction between models

//const app=require("./config/app.js");
//import express app which has routes and middle ware

//const user= require("./config/user.js");
//imports user which has tables and database.
//require("....") is used by commonJS

//(async()=>)
//async is a function used by database which takes time
//await(conectDb) wait until database connection is successful

//await User.sync({alert:true}) creates or updates user table in db automatically
//sync() makess you databae table match your model

//console.log("user table synced successfully")

//const PORT= 5000; sees port number where your server will be runned 

//app.Listen(PORT, ()=>) start the server

//app.Listen starts your server and tels them to wait for incomig request

// app.use tells express to use something
