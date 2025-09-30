import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

const BookingSummaryPage = () => {
  const { bookingId } = useParams();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBookingDetails = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("Authentication error.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(
          `http://localhost:5000/api/bookings/${bookingId}`,
          {
            headers: { "x-auth-token": token },
          }
        );
        if (!response.ok) throw new Error("Could not fetch booking details.");

        const data = await response.json();
        setBooking(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBookingDetails();
  }, [bookingId]);

  if (loading)
    return (
      <div className="container">
        <p>Loading summary...</p>
      </div>
    );
  if (error)
    return (
      <div className="container">
        <p>Error: {error}</p>
      </div>
    );
  if (!booking)
    return (
      <div className="container">
        <p>Booking not found.</p>
      </div>
    );

  const numNights = Math.round(
    (new Date(booking.check_out_date) - new Date(booking.check_in_date)) /
      (1000 * 60 * 60 * 24)
  );

  return (
    <main className="page-main-content">
      <div className="container">
        <div className="page-title">
          <h1>Booking Summary</h1>
          <p>
            Confirm your trip details. This is the final step before payment.
          </p>
        </div>
        <div
          className="summary-container"
          style={{
            maxWidth: "800px",
            margin: "2rem auto",
            background: "#fff",
            borderRadius: "20px",
            boxShadow: "0 15px 50px rgba(0,0,0,0.1)",
            overflow: "hidden",
          }}
        >
          <div
            className="summary-header"
            style={{
              backgroundColor: "var(--primary-color)",
              color: "white",
              padding: "2rem",
              textAlign: "center",
            }}
          >
            <h2>Your Trip Invoice</h2>
            <p>
              Booking ID: #STAYKART-{1000 + parseInt(booking._id.slice(-4), 16)}
            </p>
          </div>
          <div className="summary-body" style={{ padding: "2.5rem" }}>
            <div
              className="summary-section"
              style={{
                marginBottom: "2rem",
                paddingBottom: "2rem",
                borderBottom: "1px solid var(--light-gray)",
              }}
            >
              <h3
                className="section-title"
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "1.5rem",
                  color: "var(--primary-color)",
                  marginBottom: "1.5rem",
                }}
              >
                Your Stay
              </h3>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "150px 1fr",
                  gap: "1.5rem",
                  alignItems: "center",
                }}
              >
                <img
                  src={`http://localhost:5000/uploads/properties/${booking.property.images[0]}`}
                  alt="Property"
                  style={{
                    width: "150px",
                    height: "120px",
                    objectFit: "cover",
                    borderRadius: "10px",
                  }}
                />
                <div>
                  <h4 style={{ fontSize: "1.3rem", margin: "0 0 5px 0" }}>
                    {booking.property.title}
                  </h4>
                  <p style={{ margin: 0, color: "#7f8c8d" }}>
                    {booking.property.property_type}
                  </p>
                  <p style={{ margin: 0, color: "#7f8c8d" }}>
                    {booking.property.location}
                  </p>
                </div>
              </div>
            </div>
            <div
              className="summary-section"
              style={{
                marginBottom: "2rem",
                paddingBottom: "2rem",
                borderBottom: "1px solid var(--light-gray)",
              }}
            >
              <h3
                className="section-title"
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "1.5rem",
                  color: "var(--primary-color)",
                  marginBottom: "1.5rem",
                }}
              >
                Booking Details
              </h3>
              <div className="detail-list">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "1rem",
                    fontSize: "1.1rem",
                  }}
                >
                  <span>Booked by</span>
                  <strong>{booking.user.full_name}</strong>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "1rem",
                    fontSize: "1.1rem",
                  }}
                >
                  <span>Check-in Date</span>
                  <strong>
                    {new Date(booking.check_in_date).toDateString()}
                  </strong>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "1rem",
                    fontSize: "1.1rem",
                  }}
                >
                  <span>Check-out Date</span>
                  <strong>
                    {new Date(booking.check_out_date).toDateString()}
                  </strong>
                </div>
              </div>
            </div>
            <div className="summary-section">
              <h3
                className="section-title"
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "1.5rem",
                  color: "var(--primary-color)",
                  marginBottom: "1.5rem",
                }}
              >
                Price Breakdown
              </h3>
              <div className="detail-list price-details">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "1rem",
                    fontSize: "1.1rem",
                  }}
                >
                  <span>
                    ₹{booking.property.price.toLocaleString()} × {numNights}{" "}
                    nights
                  </span>
                  <strong>₹{booking.total_price.toLocaleString()}</strong>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "1rem",
                    fontSize: "1.1rem",
                  }}
                >
                  <span>Platform & Service Fee</span>
                  <strong>FREE</strong>
                </div>
                <div
                  style={{
                    marginTop: "1.5rem",
                    paddingTop: "1.5rem",
                    borderTop: "1px solid var(--light-gray)",
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "1.5rem",
                    fontWeight: "bold",
                    color: "var(--primary-color)",
                  }}
                >
                  <span>You Pay</span>
                  <span style={{ color: "var(--secondary-color)" }}>
                    ₹{booking.total_price.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div
            className="summary-footer"
            style={{
              padding: "2.5rem",
              background: "#f7f9f9",
              textAlign: "center",
            }}
          >
            <Link
              to={`/payment/${bookingId}`}
              className="btn btn-accent"
              style={{
                width: "100%",
                maxWidth: "400px",
                padding: "1rem",
                fontSize: "1.2rem",
                fontWeight: "bold",
              }}
            >
              Confirm & Proceed to Payment
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
};

export default BookingSummaryPage;
