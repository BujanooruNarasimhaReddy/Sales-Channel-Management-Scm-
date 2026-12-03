import React from "react";
import { Navigate } from "react-router-dom";

const getPermission = (key) => {
  const value = localStorage.getItem(key);
  return value ? value.replace(/"/g, "") : "";
};
const PrivateRoute = ({ permissionKey, children }) => {
  // If no permission required → allow
  if (!permissionKey) {
    return children;
  }
  const hasAccess = getPermission(permissionKey) === "1";
  return hasAccess ? children : <Navigate to="/" replace />;
};

export default PrivateRoute;