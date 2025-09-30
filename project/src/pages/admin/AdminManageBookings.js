import React, { useState, useEffect } from "react";

const AdminManageBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    const token = localStorage.getItem("token");
    try {
      const response = await fetch("http://localhost:5000/api/admin/bookings", {
        headers: { "x-auth-token": token },
      });
      const data = await response.json();
      setBookings(data);
    } catch (error) {
      console.error("Failed to fetch bookings:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleDeleteBooking = async (bookingId) => {
    if (
      !window.confirm("Are you sure you want to delete this booking record?")
    ) {
      return;
    }

    const token = localStorage.getItem("token");
    try {
      await fetch(`http://localhost:5000/api/admin/bookings/${bookingId}`, {
        method: "DELETE",
        headers: { "x-auth-token": token },
      });
      // Refresh the booking list after deletion
      fetchBookings();
    } catch (error) {
      console.error("Failed to delete booking:", error);
    }
  };

  const getStatusBadge = (status) => {
    switch (status.toLowerCase()) {
      case "approved":
        return "bg-success";
      case "pending":
        return "bg-warning";
      default:
        return "bg-danger";
    }
  };

  if (loading) return <p>Loading bookings...</p>;

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Manage All Bookings</h2>
      </div>

      <div className="card">
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-striped table-hover">
              <thead className="thead-dark">
                <tr>
                  <th>Property Name</th>
                  <th>Booked By</th>
                  <th>Dates</th>
                  <th>Total Price</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {bookings.length > 0 ? (
                  bookings.map((booking) => (
                    <tr key={booking._id}>
                      <td>
                        {booking.property
                          ? booking.property.title
                          : "Property Deleted"}
                      </td>
                      <td>
                        {booking.user ? booking.user.full_name : "User Deleted"}
                      </td>
                      <td>
                        {new Date(booking.check_in_date).toLocaleDateString()} -{" "}
                        {new Date(booking.check_out_date).toLocaleDateString()}
                      </td>
                      <td>₹{Number(booking.total_price).toLocaleString()}</td>
                      <td>
                        <span
                          className={`badge ${getStatusBadge(booking.status)}`}
                        >
                          {booking.status}
                        </span>
                      </td>
                      <td>
                        <button
                          onClick={() => handleDeleteBooking(booking._id)}
                          className="btn btn-danger btn-sm"
                        >
                          <i className="fas fa-trash"></i> Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center">
                      No bookings found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminManageBookings;
