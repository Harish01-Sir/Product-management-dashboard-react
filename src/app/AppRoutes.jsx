import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Login from "../auth/Login";
import ProtectedRoute from "../auth/ProtectedRoute";
import Dashboard from "../pages/Dashboard";
import MainLayout from "../layouts/MainLayout";
import Products from './../pages/Products';

const AppRoutes = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
            <Route path="/dashboard" element={<Dashboard/>} />
            <Route path="/products" element={<Products/>}/>
          </Route>
        </Route>
      </Routes>
    </div>
  );
};

export default AppRoutes;
