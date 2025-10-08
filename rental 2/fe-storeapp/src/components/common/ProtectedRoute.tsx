import React, {
  useEffect,
} from "react";
import {
  Navigate,
  useNavigate,
} from "react-router-dom";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<
  ProtectedRouteProps
> = ({ children }) => {
  const navigate =
    useNavigate();
  const token =
    localStorage.getItem(
      "adminToken"
    );
  const userData =
    localStorage.getItem(
      "adminUser"
    );

  useEffect(() => {
    if (
      !token ||
      !userData ||
      userData ===
        "undefined" ||
      userData === null
    ) {
      navigate(
        "/admin",
        {
          replace: true,
        }
      );
    }
  }, [
    token,
    userData,
    navigate,
  ]);

  if (
    !token ||
    !userData ||
    userData ===
      "undefined" ||
    userData === null
  ) {
    return (
      <Navigate
        to="/admin"
        replace
      />
    );
  }

  return (
    <>{children}</>
  );
};

export default ProtectedRoute;
