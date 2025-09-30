import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

const AdminHeader = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear the token and user info from browser storage
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    // Redirect to the homepage
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <Link className="navbar-brand" to="/admin">
        <strong>StayKart</strong> Admin
      </Link>
      <div className="collapse navbar-collapse">
        <ul className="navbar-nav mr-auto">
          <li className="nav-item">
            <NavLink className="nav-link" to="/admin" end>
              <i className="fas fa-tachometer-alt"></i> Dashboard
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink className="nav-link" to="/admin/manage-properties">
              <i className="fas fa-home"></i> Manage Properties
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink className="nav-link" to="/admin/manage-users">
              <i className="fas fa-users"></i> Manage Users
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink className="nav-link" to="/admin/manage-bookings">
              <i className="fas fa-calendar-check"></i> Manage Bookings
            </NavLink>
          </li>
        </ul>
        <button onClick={handleLogout} className="btn btn-danger">
          <i className="fas fa-sign-out-alt"></i> Logout
        </button>
      </div>
    </nav>
  );
};

export default AdminHeader;
