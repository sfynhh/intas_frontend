// import { useState } from "react";
// import reactLogo from "./assets/react.svg";
// import viteLogo from "/vite.svg";
import $ from "jquery";
import Header from "./partials/Header.jsx";
import Navbar from "./partials/Navbar.jsx";
import Content from "./main/exercise/Content.jsx";
import Dash from "./main/dashboard/index.jsx";
import Employee from "./main/employee/index.jsx";
import listInventaris from "./main/listInventaris/index.jsx";
import loanCart from "./main/loanCart/index.jsx";
import loanProcess from "./main/loanProcess/index.jsx";
import userManagement from "./main/userManagement/index.jsx";
import {BrowserRouter, Routes, Route, Navigate, useNavigate  } from "react-router-dom";
import { LogIn, LayoutDashboard, User, List, ShoppingCart, Loader } from 'lucide-react';
import React, { useState, useEffect } from 'react';
// 1. KOMPONEN LOGIN
import Login from "./components/Login.jsx"; // ✅ Import baru

window.$ = $;

// 2. KOMPONEN PROTECTED ROUTE
// Bertugas melindungi rute. Jika tidak logged in, arahkan ke /Login
const ProtectedRoute = ({ isLoggedIn, children }) => {
  // const checkLogin = localStorage.getItem("isLoggedIn");
      console.log("Status login di localStorage melalui protectedroutes:", isLoggedIn );
  if (!isLoggedIn) {
    return <Navigate to="/Login" replace />;
  }
  return children;
};


function App() {
  // const [count, setCount] = useState(0);
  const styleCointainer = {
    display: "flex",
    justifyContent: "center",
    minHeight: "90vh",
  };

  // Gunakan state untuk melacak status login
  const [isLoggedIn, setIsLoggedIn] = useState(()=>{
     const storedLogin = localStorage.getItem("isLoggedIn") === "true";
     console.log("Status login saat inisialisasi state:", storedLogin);
     return storedLogin;
  });
   const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  // Efek untuk simulasi pengecekan status login awal (bisa dari token di localStorage)
  // useEffect(() => {
  //   // Di aplikasi nyata, Anda akan memeriksa token di sini
  //       const loggedInStatus = localStorage.getItem("isLoggedIn") === "true";
  //       console.log("Status login di localStorage:", loggedInStatus );
  //       setIsLoggedIn(loggedInStatus);
        
  //   // const token = localStorage.getItem('authToken');
  //   // if (token) { setIsLoggedIn(true); }
  //   // Untuk demo ini, kita biarkan false secara default
  // }, []);

    const handleLogin = () => {
      setIsLoggedIn(true);
      localStorage.setItem("isLoggedIn", "true"); // simpan status login
    };

    const handleLogout = () => {
    // Logika hapus token di sini
    localStorage.clear();
    setIsLoggedIn(false);
    navigate("/Login")
  };

   const DashboardLayout = (
    <>
     <Header onLogout={handleLogout} />
      <div className="page-wrapper">
        <div className="page-wrapper-inner">
          <Routes>
            <Route path="/" element={<Dash />}></Route>
            <Route path="/Exe" element={<Content />}></Route>
            <Route path="/Employee" element={<Employee />}></Route>
            <Route path="/userManagement" element={< userManagement />}></Route>
            <Route path="/listInventaris" element={< listInventaris />}></Route>
            <Route path="/loanCart" element={<loanCart />}></Route>
            <Route path="/loanProcess" element={ <loanProcess />}></Route>
          </Routes>
          <Navbar />
        </div>
      </div>
    </>
  );
  

  return (
    <>
 
        <Routes>
            {/* Rute Login tidak dilindungi */}
            <Route path="/Login" element={<Login onLogin={handleLogin} />} />
          
          

            {/* Rute Catch-All: Melindungi semua rute di dalam layout dashboard */}
            <Route 
                path="*" 
                element={
                    <ProtectedRoute isLoggedIn={isLoggedIn}>
                        {DashboardLayout}
                    </ProtectedRoute>
                } 
            />
        </Routes>

    </>
  );
}

export default App;
