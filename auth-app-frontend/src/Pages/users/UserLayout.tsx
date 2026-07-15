import useAuth from "@/auth/store";
import React from "react";
import { Navigate, Outlet } from "react-router";

function UserLayout() {
  const checkLogin = useAuth((state) => state.checkLogin);

  if (checkLogin()) {
    return (
      <div>
        <Outlet />
      </div>
    );
  } else {
    // Added the 'return' keyword here!
    // 'replace' is also a good practice here so users can't click "Back" into the protected route.
    return <Navigate to="/login" replace />;
  }
}

export default UserLayout;
