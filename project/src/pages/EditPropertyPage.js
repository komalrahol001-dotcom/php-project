import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

const EditPropertyPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    type: "Farmhouse",
    location: "",
    price: "",
    description: "",
  });
  const [images, setImages] = useState([]);
  const [newImages, setNewImages] = useState([]);
  const [amenities, setAmenities] = useState([]);
  const [loading, setLoading] = useState(true);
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

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const response = await fetch(
          `http://localhost:5000/api/properties/${id}`
        );
        if (!response.ok) throw new Error("Property not found.");
        const data = await response.json();

        setFormData({
          title: data.title,
          type: data.property_type,
          location: data.location,
          price: data.price,
          description: data.description,
        });
        setAmenities(data.amenities || []); // Ensure amenities is always an array
        setImages(data.images || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProperty();
  }, [id]);

  const onChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });
  const onFileChange = (e) => setNewImages([...e.target.files]);

  const onAmenityChange = (e) => {
    const { value, checked } = e.target;
    if (checked) {
      setAmenities((prev) => [...prev, value]);
    } else {
      setAmenities((prev) => prev.filter((a) => a !== value));
    }
  };

  const handleDeleteImage = async (index) => {
    if (!window.confirm("Are you sure you want to delete this image?")) return;

    const token = localStorage.getItem("token");
    try {
      const response = await fetch(
        `http://localhost:5000/api/properties/${id}/images/${index}`,
        {
          method: "DELETE",
          headers: { "x-auth-token": token },
        }
      );
      if (!response.ok) throw new Error("Failed to delete image.");
      const data = await response.json();
      setImages(data.images);
    } catch (err) {
      setError(err.message);
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const postData = new FormData();
    postData.append("title", formData.title);
    postData.append("property_type", formData.type);
    postData.append("location", formData.location);
    postData.append("price", formData.price);
    postData.append("description", formData.description);
    postData.append("amenities", amenities.join(","));

    for (let i = 0; i < newImages.length; i++) {
      postData.append("new_images", newImages[i]);
    }

    const token = localStorage.getItem("token");
    try {
      const response = await fetch(
        `http://localhost:5000/api/properties/${id}`,
        {
          method: "PUT",
          headers: { "x-auth-token": token },
          body: postData,
        }
      );

      if (!response.ok) throw new Error("Failed to update property.");

      setSuccess(
        "Property updated successfully! It is now pending for re-approval."
      );
      setTimeout(() => navigate("/manage-properties"), 2000);
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <p className="container">Loading...</p>;

  return (
    <main className="page-main-content">
      <div className="container">
        <div className="page-title">
          <h1>Edit Your Property</h1>
          <p>Update the details of your property below.</p>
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
          {/* Property Basics Section */}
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
                  value={formData.title}
                  onChange={onChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Property Type</label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={onChange}
                  required
                >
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
                  value={formData.location}
                  onChange={onChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Price (per night)</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={onChange}
                  required
                />
              </div>
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea
                name="description"
                rows="5"
                value={formData.description}
                onChange={onChange}
                required
              ></textarea>
            </div>
          </div>

          {/* Manage Photos Section */}
          <div className="form-section">
            <h3>
              <i className="fas fa-images"></i> Manage Photos
            </h3>
            <label>Current Photos (Click '×' to delete)</label>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
                gap: "1rem",
                marginBottom: "1.5rem",
              }}
            >
              {images.map((image, index) => (
                <div style={{ position: "relative" }} key={index}>
                  <img
                    src={`http://localhost:5000/uploads/properties/${image}`}
                    style={{
                      width: "100%",
                      height: "100px",
                      objectFit: "cover",
                      borderRadius: "8px",
                    }}
                    alt="property"
                  />
                  <button
                    type="button"
                    onClick={() => handleDeleteImage(index)}
                    style={{
                      position: "absolute",
                      top: "5px",
                      right: "5px",
                      background: "red",
                      color: "white",
                      border: "none",
                      borderRadius: "50%",
                      width: "25px",
                      height: "25px",
                      cursor: "pointer",
                      fontWeight: "bold",
                    }}
                  >
                    &times;
                  </button>
                </div>
              ))}
            </div>
            <div className="form-group">
              <label>Upload New Photos</label>
              <div className="image-upload-box">
                <i className="fas fa-cloud-upload-alt"></i>
                <p>
                  <span>Browse</span> to add more photos.
                </p>
                <input
                  type="file"
                  name="new_images"
                  className="file-input"
                  onChange={onFileChange}
                  multiple
                />
              </div>
            </div>
          </div>

          {/* Services / Amenities Section */}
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
              Update Property
            </button>
          </div>
        </form>
      </div>
    </main>
  );
};

export default EditPropertyPage;
