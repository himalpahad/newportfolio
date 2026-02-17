const express = require("express");
const cors = require("cors");
const { connectDB } = require("./config/db.js");
const authRoutes = require("./routes/auth.js");

const app = express();

// Connect to MySQL
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api", authRoutes);

// Home route
app.get("/", (req, res) => res.send("Server running!"));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));





//app.use(express.json()); it tells express to understand json data send by server
//if the request has json in the body, express.json converts into a javascript object
//now your code can acces the dta directly without req.body



//const express= require("express")
//this helps to import express framework which helps node js to handle http request
//http means way to commuincate by computer on web.

//const app =express(); handles server app
//json vaneko key value pairs like "name": "john" key is name, value is john

//we have to convert into js object, then it becomes name ="john"   
// json is just text which cant be used in code, js object can be used in code

//json is the list on paper, js object is the box holding thos items

//to convert json into js object, we do 
//app.use(express.json())
//app.use helps express js to add middleware

//get ra post method vaneko get le data lincha, post le lincha pani dincha pani
//get le url maa j ho tei dekhaucha, post le dekhaye pani url maa hide garcha
//when we login , if we use get method it logins but also shows password , but when we use post method it logins but it hides password
//app.post("./api/Register" async(req, res) =>{ })
//./api/register le local host path decha , async await function use
//const{name, email, password}= req.body; it gets value from requets body
//if (!name|| !email || !password){
//return res.status(400.json({all messages are reuqired}))
//} if any field is missing in web server, it sends error
//const newUser= await User.create ({name, email, password})  //creates new database
//for error handling we use } catch (error){}


