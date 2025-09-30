import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddPropertyPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    type: "Farmhouse",
    location: "",
    price: "",
    description: "",
  });
  const [images, setImages] = useState([]);
  const [amenities, setAmenities] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const allAmenities = [
    "AC",
    "Wi-Fi",
    "Swimming Pool",
    "Home Theater",
    "Free Parking",
    "Kitchen",
    "Private Garden",
    "BBQ Grill",
    "Power Backup",
    "Pet Friendly",
  ];

  const { title, type, location, price, description } = formData;

  const onChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const onFileChange = (e) => {
    if (e.target.files.length > 5) {
      setError("You can upload a maximum of 5 images only.");
      return;
    }
    setError("");
    setImages([...e.target.files]);
  };

  const onAmenityChange = (e) => {
    const { value, checked } = e.target;
    if (checked) {
      setAmenities([...amenities, value]);
    } else {
      setAmenities(amenities.filter((amenity) => amenity !== value));
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const postData = new FormData();
    postData.append("title", title);
    postData.append("property_type", type);
    postData.append("location", location);
    postData.append("price", price);
    postData.append("description", description);
    postData.append("amenities", amenities.join(",")); // Array ko string me bhejein

    for (let i = 0; i < images.length; i++) {
      postData.append("images", images[i]);
    }

    const token = localStorage.getItem("token");
    try {
      const response = await fetch("http://localhost:5000/api/properties", {
        method: "POST",
        headers: {
          "x-auth-token": token,
        },
        body: postData,
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.message || "Failed to add property.");
      }

      setSuccess(
        "Property listed successfully! It is now pending for admin approval."
      );
      // Form ko reset karein
      setFormData({
        title: "",
        type: "Farmhouse",
        location: "",
        price: "",
        description: "",
      });
      setImages([]);
      setAmenities([]);
      document.getElementById("image-input").value = null; // file input ko clear karein

      setTimeout(() => {
        navigate("/manage-properties");
      }, 2000);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="page-main-content">
      <div className="container">
        <div className="page-title">
          <h1>List Your Unique Property</h1>
          <p>
            Join our curated collection of unique stays. Fill in the details
            below.
          </p>
        </div>

        {success && (
          <div
            style={{
              backgroundColor: "#d4edda",
              color: "#155724",
              padding: "1rem",
              borderRadius: "8px",
              marginBottom: "1rem",
              textAlign: "center",
            }}
          >
            {success}
          </div>
        )}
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

        <form className="add-property-form glass-form-card" onSubmit={onSubmit}>
          <div className="form-section">
            <h3>
              <i className="fas fa-home"></i> Property Basics
            </h3>
            <div className="form-grid">
              <div className="form-group">
                <label>Property Title</label>
                <input
                  type="text"
                  name="title"
                  value={title}
                  onChange={onChange}
                  placeholder="e.g., The Serene Villa"
                  required
                />
              </div>
              <div className="form-group">
                <label>Property Type</label>
                <select name="type" value={type} onChange={onChange} required>
                  <option value="Farmhouse">Farmhouse</option>
                  <option value="Pool Farmhouse">Pool Farmhouse</option>
                  <option value="Hotel">Hotel</option>
                </select>
              </div>
              <div className="form-group">
                <label>Location</label>
                <input
                  type="text"
                  name="location"
                  value={location}
                  onChange={onChange}
                  placeholder="e.g., Dumas, Surat"
                  required
                />
              </div>
              <div className="form-group">
                <label>Price (per night)</label>
                <input
                  type="number"
                  name="price"
                  value={price}
                  onChange={onChange}
                  placeholder="e.g., 15000"
                  required
                />
              </div>
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea
                name="description"
                rows="5"
                value={description}
                onChange={onChange}
                placeholder="Tell us what makes your place special..."
                required
              ></textarea>
            </div>
          </div>

          <div className="form-section">
            <h3>
              <i className="fas fa-images"></i> Photos
            </h3>
            <div className="form-group">
              <div className="image-upload-box">
                <i className="fas fa-cloud-upload-alt"></i>
                <p>
                  Drag & Drop up to 5 photos here, or <span>browse</span> to
                  upload.
                </p>
                <input
                  type="file"
                  id="image-input"
                  name="images"
                  className="file-input"
                  onChange={onFileChange}
                  multiple
                  required
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3>
              <i className="fas fa-concierge-bell"></i> Services / Amenities
            </h3>
            <div className="amenities-grid">
              {allAmenities.map((amenity) => (
                <label className="custom-checkbox" key={amenity}>
                  {amenity}
                  <input
                    type="checkbox"
                    name="amenities"
                    value={amenity}
                    checked={amenities.includes(amenity)}
                    onChange={onAmenityChange}
                  />
                  <span className="checkmark"></span>
                </label>
              ))}
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-accent">
              Submit Property
            </button>
          </div>
        </form>
      </div>
    </main>
  );
};

export default AddPropertyPage;
