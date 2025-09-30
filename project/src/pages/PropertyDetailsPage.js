import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

const PropertyDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [property, setProperty] = useState(null);
  const [userBooking, setUserBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guestCount, setGuestCount] = useState(1);

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      try {
        // Step 1: Property ki details fetch karein (ismein 'isCurrentlyBooked' bhi hai)
        const propResponse = await fetch(
          `http://localhost:5000/api/properties/${id}`
        );
        if (!propResponse.ok) throw new Error("Property not found");
        const propData = await propResponse.json();
        setProperty(propData);

        // Step 2: Agar user logged in hai, to uski specific booking check karein
        const token = localStorage.getItem("token");
        if (token) {
          const statusResponse = await fetch(
            `http://localhost:5000/api/bookings/user-status/${id}`,
            {
              headers: { "x-auth-token": token },
            }
          );
          if (statusResponse.ok) {
            const statusData = await statusResponse.json();
            setUserBooking(statusData); // Yeh null bhi ho sakta hai
          }
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  const handleBooking = (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }
    navigate(`/book/${id}`, { state: { checkIn, checkOut, guestCount } });
  };

  const renderBookingSection = () => {
    // Condition 1: Agar owner ne property unavailable ki hai
    if (property.availability !== "available") {
      return (
        <div className="booking-status-box unavailable-message">
          <h4>Currently Unavailable</h4>
          <p>The owner has marked this property as unavailable.</p>
        </div>
      );
    }

    // Condition 2: Agar current user ne book kar rakhi hai
    if (userBooking) {
      if (userBooking.status === "pending") {
        return (
          <div className="booking-status-box status-pending">
            <h4>Your Request is Pending</h4>
            <p>You will be notified once the owner approves.</p>
          </div>
        );
      }
      if (userBooking.status === "approved") {
        return (
          <div className="booking-status-box status-approved">
            <h4>Your Booking is Confirmed!</h4>
            <p>This property is booked by you.</p>
          </div>
        );
      }
    }

    // Condition 3: Agar property kisi aur ne book kar rakhi hai
    if (property.isCurrentlyBooked) {
      return (
        <div className="booking-status-box unavailable-message">
          <h4>Already Booked</h4>
          <p>This property is currently occupied. Please check back later.</p>
        </div>
      );
    }

    // Condition 4: Agar property book karne ke liye available hai
    const today = new Date().toISOString().split("T")[0];
    return (
      <form onSubmit={handleBooking}>
        <div className="form-group">
          <label>CHECK-IN</label>
          <input
            type="date"
            name="check_in"
            min={today}
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>CHECK-OUT</label>
          <input
            type="date"
            name="check_out"
            min={checkIn || today}
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>GUESTS</label>
          <select
            name="guest_count"
            value={guestCount}
            onChange={(e) => setGuestCount(e.target.value)}
            required
          >
            {[...Array(5).keys()].map((i) => (
              <option key={i + 1} value={i + 1}>
                {i + 1} Guest(s)
              </option>
            ))}
          </select>
        </div>
        <button type="submit" className="btn btn-accent book-btn">
          Book Now
        </button>
      </form>
    );
  };

  if (loading)
    return (
      <div className="container">
        <p>Loading...</p>
      </div>
    );
  if (error)
    return (
      <div className="container">
        <p>Error: {error}</p>
      </div>
    );
  if (!property)
    return (
      <div className="container">
        <p>Property not found.</p>
      </div>
    );

  return (
    <main className="page-main-content">
      <div className="container">
        <div className="property-header">
          <h1>{property.title}</h1>
          <p>
            <i className="fas fa-map-marker-alt"></i> {property.location}
          </p>
        </div>
        <div className="gallery-grid">
          <div className="main-image">
            <img
              src={`http://localhost:5000/uploads/properties/${property.images[0]}`}
              alt="Main property view"
            />
          </div>
          <div className="thumbnail-images">
            {property.images.slice(1, 4).map((img, index) => (
              <img
                key={index}
                src={`http://localhost:5000/uploads/properties/${img}`}
                alt={`Thumbnail ${index + 1}`}
              />
            ))}
            {property.images.length > 4 && (
              <div className="show-all-photos">
                <i className="fas fa-th"></i>
                <span>{property.images.length} Photos</span>
              </div>
            )}
          </div>
        </div>
        <div className="property-body-grid">
          <div className="property-description">
            <h2>
              Entire {property.property_type.toLowerCase()} hosted by{" "}
              {property.user.full_name}
            </h2>
            <p>{property.description}</p>
          </div>
          <div className="booking-card glass-form-card">
            <h3>
              <strong>₹{Number(property.price).toLocaleString()}</strong> /
              night
            </h3>
            {renderBookingSection()}
          </div>
        </div>
        <div className="display-section">
          <h2>What this place offers</h2>
          <div className="display-list">
            {property.amenities.map((amenity, index) => (
              <div className="display-item" key={index}>
                <i
                  className="fas fa-check-circle"
                  style={{ color: "var(--primary-color)" }}
                ></i>{" "}
                {amenity}
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
};

export default PropertyDetailsPage;
