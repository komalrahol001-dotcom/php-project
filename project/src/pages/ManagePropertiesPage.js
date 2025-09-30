import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const ManagePropertiesPage = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProperties = async () => {
    const token = localStorage.getItem("token");
    try {
      const response = await fetch("http://localhost:5000/api/properties", {
        headers: { "x-auth-token": token },
      });
      if (!response.ok) throw new Error("Failed to fetch properties.");
      const data = await response.json();
      setProperties(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  const handleDelete = async (propertyId) => {
    if (!window.confirm("Are you sure you want to delete this property?"))
      return;

    const token = localStorage.getItem("token");
    try {
      const response = await fetch(
        `http://localhost:5000/api/properties/${propertyId}`,
        {
          method: "DELETE",
          headers: { "x-auth-token": token },
        }
      );
      if (!response.ok) throw new Error("Failed to delete property.");

      setProperties(properties.filter((p) => p._id !== propertyId));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleToggleAvailability = async (propertyId) => {
    const token = localStorage.getItem("token");
    try {
      const response = await fetch(
        `http://localhost:5000/api/properties/${propertyId}/toggle-availability`,
        {
          method: "PATCH",
          headers: { "x-auth-token": token },
        }
      );

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.msg || "Failed to toggle availability.");
      }

      const updatedProperty = await response.json();
      setProperties(
        properties.map((p) => (p._id === propertyId ? updatedProperty : p))
      );
    } catch (err) {
      alert(err.message); // Show alert for admin restricted properties
    }
  };

  const getStatusBadge = (status) => {
    const lowerStatus = status.toLowerCase();
    return (
      <span className={`badge-status badge-${lowerStatus}`}>{status}</span>
    );
  };

  if (loading) return <p className="container">Loading properties...</p>;
  if (error)
    return (
      <p className="container" style={{ color: "red" }}>
        {error}
      </p>
    );

  return (
    <div className="container page-main-content">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "2.5rem",
        }}
      >
        <h1 style={{ fontFamily: "var(--font-heading)" }}>
          Manage My Properties
        </h1>
        <Link to="/add-property" className="btn btn-accent">
          Add New Property
        </Link>
      </div>

      <table className="table-custom">
        <thead>
          <tr>
            <th style={{ width: "12%" }}>Image</th>
            <th style={{ width: "30%" }}>Property Title</th>
            <th style={{ width: "17%", textAlign: "center" }}>Admin Status</th>
            <th style={{ width: "21%", textAlign: "center" }}>Your Status</th>
            <th style={{ width: "20%", textAlign: "center" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {properties.length > 0 ? (
            properties.map((prop) => (
              <tr key={prop._id}>
                <td>
                  <img
                    src={`http://localhost:5000/uploads/properties/${prop.images[0]}`}
                    width="100"
                    height="75"
                    style={{ objectFit: "cover", borderRadius: "8px" }}
                    alt={prop.title}
                  />
                </td>
                <td>
                  <div className="property-title">{prop.title}</div>
                  <small className="text-muted">{prop.location}</small>
                </td>
                <td style={{ textAlign: "center" }}>
                  {getStatusBadge(prop.status)}
                </td>
                <td style={{ textAlign: "center" }}>
                  {prop.restricted_by_admin ? (
                    <span className="badge-status badge-restricted">
                      Restricted by Admin
                    </span>
                  ) : (
                    getStatusBadge(prop.availability)
                  )}
                </td>
                <td className="text-center action-btns">
                  <Link
                    to={`/edit-property/${prop._id}`}
                    className="btn btn-primary btn-sm"
                    title="Edit"
                  >
                    <i className="fas fa-edit"></i>
                  </Link>
                  <button
                    onClick={() => handleToggleAvailability(prop._id)}
                    className="btn btn-secondary btn-sm"
                    title="Change Availability"
                    disabled={prop.restricted_by_admin}
                  >
                    <i className="fas fa-sync-alt"></i>
                  </button>
                  <button
                    onClick={() => handleDelete(prop._id)}
                    className="btn btn-danger btn-sm"
                    title="Delete"
                  >
                    <i className="fas fa-trash"></i>
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" style={{ textAlign: "center", padding: "2rem" }}>
                You haven't listed any properties yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ManagePropertiesPage;
