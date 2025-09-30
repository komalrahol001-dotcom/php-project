import React, { useState, useEffect } from "react";
import "../../assets/css/admin.css"; // CSS Import karein

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      const token = localStorage.getItem("token");
      const response = await fetch("http://localhost:5000/api/admin/stats", {
        headers: { "x-auth-token": token },
      });
      const data = await response.json();
      setStats(data);
    };
    fetchStats();
  }, []);

  if (!stats) return <p>Loading dashboard...</p>;

  return (
    <div>
      <h1 className="mb-4">Admin Dashboard</h1>
      <div className="dashboard-cards">
        <div className="card dashboard-card card-users">
          <div className="icon">
            <i className="fas fa-users"></i>
          </div>
          <div className="card-info">
            <h3>{stats.totalUsers}</h3>
            <p>Total Users</p>
          </div>
        </div>
        <div className="card dashboard-card card-properties">
          <div className="icon">
            <i className="fas fa-home"></i>
          </div>
          <div className="card-info">
            <h3>{stats.totalProperties}</h3>
            <p>Total Properties</p>
          </div>
        </div>
        <div className="card dashboard-card card-pending">
          <div className="icon">
            <i className="fas fa-hourglass-half"></i>
          </div>
          <div className="card-info">
            <h3>{stats.pendingProperties}</h3>
            <p>Pending Approvals</p>
          </div>
        </div>
        <div className="card dashboard-card card-bookings">
          <div className="icon">
            <i className="fas fa-calendar-check"></i>
          </div>
          <div className="card-info">
            <h3>{stats.approvedBookings}</h3>
            <p>Approved Bookings</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
