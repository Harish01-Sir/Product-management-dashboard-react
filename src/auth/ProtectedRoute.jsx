import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { isLoggedIn } from "./authService";

const ProtectedRoute = () => {
    return isLoggedIn() ? <Outlet/> :  <Navigate to="/login" replace/>;

};



export default ProtectedRoute;
