import React from 'react';
import { Navigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const token = localStorage.getItem('token');

  if (!token) {
    return <Navigate to="/login" />;
  }

  try {
    const decodedToken = jwtDecode(token);
    const rawRoles = decodedToken.roles || [];
    const roles = Array.isArray(rawRoles) ? rawRoles : [rawRoles];

    //console.log('Token:', token);
    //console.log('Decoded:', decodedToken);
    //console.log('Roles extraídos:', roles);
    //console.log('Roles permitidos:', allowedRoles);
    
    const hasPermission =
      allowedRoles.length === 0 ||
      roles.some((role) => allowedRoles.includes(role));

    if (!hasPermission) {
      return <Navigate to="/unauthorized" />;
    }

    return children;
  } catch (error) {
    console.error("Erro ao decodificar o token:", error);
    return <Navigate to="/login" />;
  }
};

export default ProtectedRoute;
