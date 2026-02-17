const express = require("express");
const router = express.Router();
const { createAbout } = require("../controllers/aboutController.js");

// Create About entry
router.post("/about", createAbout);

module.exports = router;


//express helps you to create server and handle routes( API endpoints)

//server is like a waiter in resturant like customer browse ,server response
//A route is like specific menu for example home, about page etc
//express helps you open the shop(create a server) and decide what to give for each order(handle routes)



//example of express
// const express =require("express");   //import express framework
//    const app =express; //create server

//    //create router
//    app.get("/", (req,res)=> {       
//      res.send("Welcome to home page");


//     app.get("/about", (req,res)=>{
//       res.send("Welcome to about page");
//     })
//     app.Listen(3000, ()=>)
//     console.log("Server is running on port 3000")
//    })