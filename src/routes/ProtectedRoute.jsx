// this code protects page, without loggen in you cant see main website
// import {Naviagte} from "react-router-dom";   //we need it to redirect users to login if they are not logged in
// export default function ProtectedRoute({children}) {    //helps to wrap protected pages
//     const isLoggedIn= localStorage.getItem("isLoggedIn")  //we need to remember looged in page even when page refreshes
//     if(!isLoggedIn)
//     {
//    return <Navigate to = "/login/">; 

//     }

//  return children;   //if user is logged in show protected page

// }
// src/routes/ProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
