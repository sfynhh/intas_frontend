import $ from "jquery";
import { useMemo } from "react";
import { useEffect } from "react";
import { useState } from "react";

function Employee() {
  const handleLogout = () => {
    // Logika hapus token di sini
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
    navigate("/Login")
  };
  return (
    <>
    {handleLogout}
      <div className="">
        <p>Ini Halaman Employee</p>
      </div>
    </>
  );
}

export default Employee;
