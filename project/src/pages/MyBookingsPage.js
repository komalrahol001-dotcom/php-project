import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const MyBookingsPage = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBookings = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("Please log in to see your bookings.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(
          "http://localhost:5000/api/bookings/my-bookings",
          {
            headers: { "x-auth-token": token },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch bookings.");
        }
        const data = await response.json();
        setBookings(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm("Are you sure you want to cancel this booking?")) {
      return;
    }

    const token = localStorage.getItem("token");
    try {
      const response = await fetch(
        `http://localhost:5000/api/bookings/${bookingId}/cancel`,
        {
          method: "PATCH",
          headers: { "x-auth-token": token },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to cancel booking.");
      }

      setBookings(
        bookings.map((b) =>
          b._id === bookingId ? { ...b, status: "cancelled" } : b
        )
      );
    } catch (err) {
      setError(err.message);
    }
  };

  const getStatusStyle = (status) => {
    let color = "";
    let backgroundColor = "";
    switch (status.toLowerCase()) {
      case "approved":
        color = "#2e7d32";
        backgroundColor = "#e8f5e9";
        break;
      case "pending":
        color = "#f57c00";
        backgroundColor = "#fff8e1";
        break;
      case "rejected":
      case "cancelled":
        color = "#ad1457";
        backgroundColor = "#fce4ec";
        break;
      default:
        color = "#34495e";
        backgroundColor = "#ecf0f1";
    }
    return {
      fontWeight: "bold",
      color: color,
      backgroundColor: backgroundColor,
      padding: "3px 8px",
      borderRadius: "5px",
    };
  };

  if (loading)
    return (
      <div className="container">
        <p>Loading your bookings...</p>
      </div>
    );
  if (error)
    return (
      <div className="container" style={{ color: "red" }}>
        <p>{error}</p>
      </div>
    );

  // Filter out bookings where the property might have been deleted
  const validBookings = bookings.filter((booking) => booking.property);

  return (
    <main className="page-main-content">
      <div className="container">
        <div className="page-title">
          <h1>My Bookings</h1>
          <p>Here is a list of all your past and upcoming stays.</p>
        </div>

        <div className="bookings-list">
          {validBookings.length > 0 ? (
            validBookings.map((booking) => (
              <div key={booking._id} style={styles.bookingCard}>
                <img
                  src={`http://localhost:5000/uploads/properties/${booking.property.images[0]}`}
                  style={styles.bookingImage}
                  alt={booking.property.title}
                />

                <div style={styles.bookingDetails}>
                  <h4
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "1.5rem",
                      marginTop: 0,
                      marginBottom: "1rem",
                    }}
                  >
                    {booking.property.title}
                  </h4>
                  <p>
                    <strong>Check-in:</strong>{" "}
                    {new Date(booking.check_in_date).toLocaleDateString()}
                  </p>
                  <p>
                    <strong>Check-out:</strong>{" "}
                    {new Date(booking.check_out_date).toLocaleDateString()}
                  </p>
                  <p>
                    <strong>Status:</strong>{" "}
                    <span style={getStatusStyle(booking.status)}>
                      {booking.status.charAt(0).toUpperCase() +
                        booking.status.slice(1)}
                    </span>
                  </p>

                  <div
                    style={{
                      marginTop: "1.5rem",
                      display: "flex",
                      gap: "10px",
                      flexWrap: "wrap",
                    }}
                  >
                    <Link
                      to={`/property/${booking.property._id}`}
                      className="btn btn-primary"
                      style={{
                        textDecoration: "none",
                        padding: "8px 15px",
                        fontSize: "0.9rem",
                      }}
                    >
                      View Property & Status
                    </Link>

                    {(booking.status === "pending" ||
                      booking.status === "approved") && (
                      <button
                        onClick={() => handleCancelBooking(booking._id)}
                        className="btn btn-accent"
                        style={{ padding: "8px 15px", fontSize: "0.9rem" }}
                      >
                        Cancel Booking
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div
              style={{
                textAlign: "center",
                padding: "3rem",
                background: "#f7f9f9",
                borderRadius: "15px",
              }}
            >
              <p style={{ fontSize: "1.2rem", margin: 0 }}>
                You haven't made any bookings yet.
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

// Styles to match PHP site
const styles = {
  bookingCard: {
    display: "flex",
    flexWrap: "wrap",
    background: "#fff",
    marginBottom: "1.5rem",
    borderRadius: "15px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
    overflow: "hidden",
  },
  bookingImage: {
    width: "250px",
    height: "auto",
    objectFit: "cover",
  },
  bookingDetails: {
    padding: "1.5rem",
    flexGrow: 1,
  },
};

export default MyBookingsPage;
