import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

const PaymentPage = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [error, setError] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const [cardDetails, setCardDetails] = useState({
    card_number: "",
    expiry_date: "",
    cvv: "",
    card_holder: "",
  });

  useEffect(() => {
    const fetchBookingDetails = async () => {
      const token = localStorage.getItem("token");
      try {
        const response = await fetch(
          `http://localhost:5000/api/bookings/${bookingId}`,
          {
            headers: { "x-auth-token": token },
          }
        );
        const data = await response.json();
        setBooking(data);
      } catch (err) {
        setError("Could not fetch booking details.");
      }
    };
    fetchBookingDetails();
  }, [bookingId]);

  const handleChange = (e) => {
    let { name, value } = e.target;
    if (name === "card_number") {
      value = value
        .replace(/\D/g, "")
        .replace(/(\d{4})/g, "$1 ")
        .trim();
    } else if (name === "expiry_date") {
      value = value.replace(/\D/g, "");
      if (value.length > 2) {
        value = value.substring(0, 2) + "/" + value.substring(2, 4);
      }
    }
    setCardDetails({ ...cardDetails, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (
      !cardDetails.card_number ||
      !cardDetails.expiry_date ||
      !cardDetails.cvv ||
      !cardDetails.card_holder
    ) {
      setError("Please fill all card details.");
      return;
    }
    if (cardDetails.card_number.replace(/\s/g, "").length !== 16) {
      setError("Invalid card number. Please enter 16 digits.");
      return;
    }

    // --- DUMMY PAYMENT SUCCESS LOGIC ---
    setShowSuccess(true);
    setTimeout(() => {
      navigate("/my-bookings");
    }, 3500);
  };

  if (showSuccess) {
    return (
      <div style={styles.successAnimationContainer}>
        <div style={styles.successCard}>
          <p
            style={{
              fontFamily: "var(--font-heading)",
              color: "var(--primary-color)",
              fontSize: "2.2rem",
              marginBottom: "8px",
            }}
          >
            Request Sent!
          </p>
          <p style={{ fontSize: "1.1rem", color: "#7f8c8d" }}>
            Your booking is pending for owner's approval.
          </p>
        </div>
      </div>
    );
  }

  return (
    <main className="page-main-content">
      <div className="container">
        <div className="page-title">
          <h1>Complete Your Payment</h1>
          <p>
            Final step to confirm your booking for{" "}
            <strong>{booking ? booking.property.title : "..."}</strong>.
          </p>
        </div>

        <div style={{ maxWidth: "500px", margin: "2rem auto" }}>
          <div className="glass-form-card" style={{ padding: "2rem" }}>
            <div style={{ textAlign: "center", marginBottom: "2rem" }}>
              <h3
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "1.5rem",
                }}
              >
                Total Amount to Pay
              </h3>
              <p
                style={{
                  fontSize: "2.5rem",
                  fontWeight: "bold",
                  color: "var(--primary-color)",
                }}
              >
                ₹{booking ? booking.total_price.toLocaleString() : "..."}
              </p>
            </div>
            {error && (
              <div
                style={{
                  backgroundColor: "#f8d7da",
                  color: "#721c24",
                  padding: "1rem",
                  borderRadius: "8px",
                  marginBottom: "1rem",
                  textAlign: "center",
                }}
              >
                {error}
              </div>
            )}
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Card Number</label>
                <input
                  type="text"
                  name="card_number"
                  value={cardDetails.card_number}
                  onChange={handleChange}
                  placeholder="XXXX XXXX XXXX XXXX"
                  maxLength="19"
                  required
                />
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "1rem",
                }}
              >
                <div className="form-group">
                  <label>Expiry Date</label>
                  <input
                    type="text"
                    name="expiry_date"
                    value={cardDetails.expiry_date}
                    onChange={handleChange}
                    placeholder="MM/YY"
                    maxLength="5"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>CVV</label>
                  <input
                    type="text"
                    name="cvv"
                    value={cardDetails.cvv}
                    onChange={handleChange}
                    placeholder="123"
                    maxLength="3"
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Card Holder Name</label>
                <input
                  type="text"
                  name="card_holder"
                  value={cardDetails.card_holder}
                  onChange={handleChange}
                  placeholder="e.g. Prit Radadiya"
                  required
                />
              </div>
              <div style={{ marginTop: "1.5rem" }}>
                <button
                  type="submit"
                  className="btn btn-accent"
                  style={{ width: "100%", padding: "1rem", fontSize: "1.2rem" }}
                >
                  Send Booking Request
                </button>
              </div>
              <p
                style={{
                  textAlign: "center",
                  marginTop: "1rem",
                  color: "#7f8c8d",
                  fontSize: "0.9rem",
                }}
              >
                Your booking will be confirmed after owner's approval.
              </p>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
};

// Styles for success animation
const styles = {
  successAnimationContainer: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 9999,
    opacity: 1,
    transition: "opacity 0.3s ease",
  },
  successCard: {
    background: "white",
    padding: "30px 50px",
    borderRadius: "20px",
    boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
};

export default PaymentPage;
