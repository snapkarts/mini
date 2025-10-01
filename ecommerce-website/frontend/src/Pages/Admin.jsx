import React, { useState, useEffect } from 'react';
import AdminDashboard from '../Components/Admin/AdminDashboard';
import AdminLogin from '../Components/Admin/AdminLogin';

const Admin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const adminAuth = localStorage.getItem('adminAuth');
    if (adminAuth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('adminAuth');
    setIsAuthenticated(false);
  };

  if (!isAuthenticated) {
    return <AdminLogin onLogin={setIsAuthenticated} />;
  }

  return (
    <div>
      <AdminDashboard onLogout={handleLogout} />
    </div>
  );
};

export default Admin;