import React, { useState, useEffect } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";

const BookingPage = () => {
  const { id: propertyId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  // Data from previous page (PropertyDetails.js)
  const { state } = location;
  const { checkIn, checkOut, guestCount } = state || {};

  const [property, setProperty] = useState(null);
  const [error, setError] = useState("");

  // Initialize guests state based on guestCount
  const [guests, setGuests] = useState(() =>
    Array.from({ length: guestCount || 1 }, () => ({
      guest_name: "",
      guest_age: "",
      guest_aadhar: "",
    }))
  );

  useEffect(() => {
    // Redirect if state is not passed from the previous page
    if (!checkIn || !checkOut || !guestCount) {
      navigate(`/property/${propertyId}`);
      return;
    }

    // Fetch property title to display on the page
    const fetchProperty = async () => {
      try {
        const response = await fetch(
          `http://localhost:5000/api/properties/${propertyId}`
        );
        const data = await response.json();
        setProperty(data);
      } catch (err) {
        setError("Could not fetch property details.");
      }
    };

    fetchProperty();
  }, [propertyId, checkIn, checkOut, guestCount, navigate]);

  const handleGuestChange = (index, event) => {
    const newGuests = [...guests];
    newGuests[index][event.target.name] = event.target.value;
    setGuests(newGuests);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      const token = localStorage.getItem("token"); // Assuming you store JWT token in localStorage
      if (!token) {
        setError("You must be logged in to book.");
        return;
      }

      const response = await fetch(`http://localhost:5000/api/bookings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-auth-token": token,
        },
        body: JSON.stringify({
          propertyId: propertyId,
          check_in_date: checkIn,
          check_out_date: checkOut,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Booking failed.");
      }

      // Redirect to a summary or success page
      navigate(`/booking-summary/${data._id}`);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="page-main-content">
      <div className="container">
        <div className="page-title">
          <h1>Guest Details</h1>
          <p>
            Please provide details for all {guestCount} guest(s) for your
            booking at
            <strong> {property ? property.title : "..."}</strong>.
          </p>
        </div>

        {error && (
          <div
            style={{ color: "red", textAlign: "center", marginBottom: "1rem" }}
          >
            {error}
          </div>
        )}

        <div
          className="booking-form-wrapper"
          style={{ maxWidth: "600px", margin: "0 auto" }}
        >
          <form
            className="booking-form glass-form-card"
            onSubmit={handleSubmit}
          >
            {guests.map((guest, index) => (
              <div
                className="form-section"
                key={index}
                style={{ paddingBottom: "1rem", marginBottom: "1rem" }}
              >
                <h3>Guest {index + 1} Information</h3>
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="guest_name"
                    className="form-control"
                    value={guest.guest_name}
                    onChange={(e) => handleGuestChange(index, e)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Age</label>
                  <input
                    type="number"
                    name="guest_age"
                    className="form-control"
                    value={guest.guest_age}
                    onChange={(e) => handleGuestChange(index, e)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Aadhar Card Number (Optional)</label>
                  <input
                    type="text"
                    name="guest_aadhar"
                    className="form-control"
                    value={guest.guest_aadhar}
                    onChange={(e) => handleGuestChange(index, e)}
                  />
                </div>
              </div>
            ))}

            <div className="form-actions" style={{ textAlign: "center" }}>
              <button
                type="submit"
                className="btn btn-accent"
                style={{ width: "100%" }}
              >
                Proceed to Summary
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
};

export default BookingPage;
