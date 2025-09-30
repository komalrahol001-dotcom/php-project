import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Layouts
import MainLayout from "./components/common/MainLayout";
import AdminLayout from "./pages/admin/AdminLayout";

// Page Imports
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "./pages/DashboardPage";
import PropertyDetailsPage from "./pages/PropertyDetailsPage";
import AddPropertyPage from "./pages/AddPropertyPage";
import EditPropertyPage from "./pages/EditPropertyPage";
import ManagePropertiesPage from "./pages/ManagePropertiesPage";
import MyBookingsPage from "./pages/MyBookingsPage";
import PropertiesPage from "./pages/PropertiesPage";
import AboutPage from "./pages/AboutPage";
import BookingPage from "./pages/BookingPage";
import BookingSummaryPage from "./pages/BookingSummaryPage";
import PaymentPage from "./pages/PaymentPage";

// Admin Page Imports
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminManageProperties from "./pages/admin/AdminManageProperties";
import AdminManageUsers from "./pages/admin/AdminManageUsers";
import AdminManageBookings from "./pages/admin/AdminManageBookings";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Routes WITH Header and Footer */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/property/:id" element={<PropertyDetailsPage />} />
          <Route path="/add-property" element={<AddPropertyPage />} />
          <Route path="/edit-property/:id" element={<EditPropertyPage />} />
          <Route path="/manage-properties" element={<ManagePropertiesPage />} />
          <Route path="/my-bookings" element={<MyBookingsPage />} />
          <Route path="/properties" element={<PropertiesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/book/:id" element={<BookingPage />} />
          <Route
            path="/booking-summary/:bookingId"
            element={<BookingSummaryPage />}
          />
          <Route path="/payment/:bookingId" element={<PaymentPage />} />
        </Route>

        {/* Routes WITHOUT Header and Footer */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Admin Routes with Admin Layout */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="manage-properties" element={<AdminManageProperties />} />
          <Route path="manage-users" element={<AdminManageUsers />} />
          <Route path="manage-bookings" element={<AdminManageBookings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
