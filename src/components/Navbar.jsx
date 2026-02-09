// import { useLocation } from "react-router-dom";

// const Navbar = () => {
//   const location = useLocation();
//   const pathname = location.pathname;

//   // Hide navbar on login page
//   if (pathname === "/login") return null;

//   // Function to get title based on route
//   const getTitle = () => {
//     if (pathname.startsWith("/dashboard")) return "Dashboard";
//     if (pathname.startsWith("/products")) return "Products";
//     if (pathname.startsWith("/users")) return "Users";
//     return "App";
//   };

//   return (
//     <nav className="h-14 px-6 flex items-center bg-slate-800 text-white">
//       <h1 className="text-xl font-semibold">
//         {getTitle()}
//       </h1>
//     </nav>
//   );
// };

// export default Navbar;


import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { logout } from '../auth/authService';
import { Menu } from 'lucide-react';

const Navbar = ({setIsMobileOpen}) => {

  const navigate = useNavigate()

  const location =useLocation()
  console.log(location,"location");

  const pathname = location.pathname
  console.log(pathname,"pathname");
  
  const getTitles = () => {
    if(pathname.startsWith("/dashboard")) return "Dashboard";
    if(pathname.startsWith("/products")) return "Products";
    // if(pathname.startsWith("/products")) return "Products";
    return "App"
  }

  const handleLogout = () => {
    logout()
    navigate("/login")
  }

  return (
    <nav className='bg-[#FFFFFF] w-full h-15 flex justify-between shadow-sm items-center p-5'>
      {<Menu className='w-5 md:hidden' onClick={()=> setIsMobileOpen(true)}/>}
      <h1 className='text-gray-900 text-lg font-medium'>{getTitles()}</h1>
      <button className='border border-gray-300 px-4 py-2 rounded-md cursor-pointer hover:bg-gray-800 hover:text-gray-50' onClick={handleLogout}>Logout</button>
    </nav>
  )
}

export default Navbar

