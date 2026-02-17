// src/pages/Login.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import login from "../assets/login.png"; // background image

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    if (storedUsers.length === 0) {
      const defaultUsers = [{ username: "admin", password: "1234" }];
      localStorage.setItem("users", JSON.stringify(defaultUsers));
      setUsers(defaultUsers);
    } else {
      setUsers(storedUsers);
    }
  }, []);

  const handleLogin = () => {
    const user = users.find(
      (u) =>
        u.username.toLowerCase() === username.toLowerCase() &&
        u.password === password
    );

    if (user) {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("currentUser", user.username);
      navigate("/");
    } else {
      alert("Wrong username or password");
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center bg-center bg-no-repeat bg-cover px-4"
      style={{ backgroundImage: `url(${login})` }}
    >

      {/* Username Input */}
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        className="w-full max-w-sm p-3 mb-4 rounded placeholder-white bg-white/20 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 drop-shadow-md text-base sm:text-lg"
      />

      {/* Password Input */}
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full max-w-sm p-3 mb-4 rounded placeholder-white bg-white/20 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 drop-shadow-md text-base sm:text-lg"
      />

      {/* Login Button */}
      <button
        onClick={handleLogin}
        className="w-full max-w-sm bg-blue-600 hover:bg-blue-700 text-white font-bold p-3 rounded drop-shadow-md mb-4 text-base sm:text-lg"
      >
        Login
      </button>

      {/* Register Link */}
      <p className="text-white drop-shadow-md text-sm sm:text-base">
        Don't have an account?{" "}
        <span
          className="text-blue-400 cursor-pointer"
          onClick={() => navigate("/register")}
        >
          Register here
        </span>
      </p>
    </div>
  );
}



// import React, {useState, useEffect} from React;
// import {useNavigate} from " react-router-dom"; //helps user to move to another page in the app
// export default function login() {       //export default means other component can use this file

//     const [userName, setuserName] = useState("");  //it stores what user types, set updates it value 
//     const[password,setPassword]= useState("");  //("") means it initializes  string as empty
//     const [users, setUsers] =useState([]); //intializes array as empty 
//     const navigate =useNavigate();

//     useEffect(()=>{

//         const storedUsers= JSON.parse(localStorage.getItem("users")) || [];
//         if(storedUsers.length==0){    //checks if there are no users saved in the browser
//             //withouut default users no user exist so we create a default user
//             const defaultUsers =[{username:"admin", password="1,2,3,4,5" }];
//             //json.parse conerts string into array, json.stringify converts array into string
//             Localstorage.setItem("users" JSON.stringify(defaultUsers));
//             setUsers(defaultUsers) //update users state variable so it includes default
//         } else{
//             setUsers(storedUsers); //is users are already there  

//         },  []); //empty array means useEffect runs only once
//          const handle Login = () =>{
//             const user= users.find(  // search user array for matching user
//                 //lowercase jelps to make all the capital letter small
//                 //toLowerCase is case sensitive 

//                 (u) =>
//                     u.username.toLowerCase()==userName.toLowerCase()&&
//                 u.password==password

//                 if(user){ //checks if username found

//                     //login true vakoo local storage maa save garne to  know someone logged in
//            localStorage.setItem("isLoggedIn", "true");



//                     //saves true in locaalstorahe to remember someone is logged in
                    
     
//       //login gareko user ko username  save in local storage

//        localStorage.setitem (" currentUser", user.username);

//                 }
//             )
//          }
             
//         }

//     }
    





