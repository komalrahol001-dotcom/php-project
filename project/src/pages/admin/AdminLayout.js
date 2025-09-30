import React from "react";
import { Outlet } from "react-router-dom";
import AdminHeader from "./AdminHeader"; // Import the new header
import "../../assets/css/admin.css"; // Import the CSS

const AdminLayout = () => {
  return (
    <div className="admin-layout">
      <AdminHeader />
      <div className="admin-main-content">
        <Outlet /> {/* Child pages will render here */}
      </div>
    </div>
  );
};

export default AdminLayout;
