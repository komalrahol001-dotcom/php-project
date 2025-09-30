import React, { useState, useEffect } from "react";

const AdminManageProperties = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  // Server se saari properties fetch karne ka function
  const fetchProperties = async () => {
    const token = localStorage.getItem("token");
    try {
      const response = await fetch(
        "http://localhost:5000/api/admin/properties",
        {
          headers: { "x-auth-token": token },
        }
      );
      if (!response.ok) throw new Error("Failed to fetch properties.");
      const data = await response.json();
      setProperties(data);
    } catch (error) {
      console.error("Failed to fetch properties:", error);
    } finally {
      setLoading(false);
    }
  };

  // Component load hone par properties fetch karein
  useEffect(() => {
    fetchProperties();
  }, []);

  // Property ka status (approved/rejected) update karne ka function
  const handleUpdateStatus = async (id, status) => {
    const token = localStorage.getItem("token");
    await fetch(`http://localhost:5000/api/admin/properties/${id}/status`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "x-auth-token": token,
      },
      body: JSON.stringify({ status }),
    });
    fetchProperties(); // List ko refresh karein
  };

  // Property ki availability (restrict/unrestrict) toggle karne ka function
  const handleToggleAvailability = async (id) => {
    const token = localStorage.getItem("token");
    await fetch(
      `http://localhost:5000/api/admin/properties/${id}/toggle-availability`,
      {
        method: "PUT",
        headers: { "x-auth-token": token },
      }
    );
    fetchProperties(); // List ko refresh karein
  };

  // Property ko delete karne ka function
  const handleDelete = async (id) => {
    if (
      !window.confirm(
        "Are you sure? This will delete the property and all its bookings."
      )
    )
      return;

    const token = localStorage.getItem("token");
    await fetch(`http://localhost:5000/api/admin/properties/${id}`, {
      method: "DELETE",
      headers: { "x-auth-token": token },
    });
    fetchProperties(); // List ko refresh karein
  };

  // Status ke hisaab se badge ka color set karne ka helper function
  const getStatusBadgeClass = (status) => {
    switch (status.toLowerCase()) {
      case "approved":
        return "badge-success";
      case "pending":
        return "badge-warning";
      case "rejected":
        return "badge-danger";
      case "available":
        return "badge-info";
      case "unavailable":
        return "badge-secondary";
      default:
        return "badge-light";
    }
  };

  if (loading)
    return (
      <div className="container mt-4">
        <p>Loading properties...</p>
      </div>
    );

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>
          <i className="fas fa-home text-primary"></i> Manage Properties
        </h2>
      </div>

      <div className="card shadow-sm">
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-hover table-borderless align-middle">
              <thead className="thead-light">
                <tr>
                  <th>Image</th>
                  <th>Property Title</th>
                  <th>Owner</th>
                  <th>Price / night</th>
                  <th>Status</th>
                  <th className="text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {properties.length > 0 ? (
                  properties.map((prop) => (
                    <tr key={prop._id}>
                      <td>
                        <img
                          src={`http://localhost:5000/uploads/properties/${prop.images[0]}`}
                          alt={prop.title}
                          className="admin-table-img"
                        />
                      </td>
                      <td>
                        <strong>{prop.title}</strong>
                        <br />
                        <small className="text-muted">{prop.location}</small>
                      </td>
                      <td>{prop.user ? prop.user.full_name : "N/A"}</td>
                      <td>₹{Number(prop.price).toLocaleString()}</td>
                      <td>
                        <span
                          className={`badge badge-pill ${getStatusBadgeClass(
                            prop.status
                          )}`}
                        >
                          {prop.status}
                        </span>
                        {prop.status === "approved" && (
                          <span
                            className={`badge badge-pill ${getStatusBadgeClass(
                              prop.availability
                            )} ml-1`}
                          >
                            {prop.availability}
                          </span>
                        )}
                        {prop.restricted_by_admin && (
                          <span className="badge badge-pill badge-danger ml-1">
                            Restricted
                          </span>
                        )}
                      </td>
                      <td className="text-center">
                        {prop.status === "pending" && (
                          <>
                            <button
                              onClick={() =>
                                handleUpdateStatus(prop._id, "approved")
                              }
                              className="btn btn-success btn-sm"
                              title="Approve"
                            >
                              <i className="fas fa-check"></i>
                            </button>
                            <button
                              onClick={() =>
                                handleUpdateStatus(prop._id, "rejected")
                              }
                              className="btn btn-warning btn-sm ml-1"
                              title="Reject"
                            >
                              <i className="fas fa-times"></i>
                            </button>
                          </>
                        )}
                        {prop.status === "approved" && (
                          <button
                            onClick={() => handleToggleAvailability(prop._id)}
                            className={`btn btn-sm ${
                              prop.availability === "available"
                                ? "btn-secondary"
                                : "btn-info"
                            }`}
                            title={
                              prop.availability === "available"
                                ? "Restrict"
                                : "Make Available"
                            }
                          >
                            <i
                              className={`fas ${
                                prop.availability === "available"
                                  ? "fa-lock"
                                  : "fa-lock-open"
                              }`}
                            ></i>
                          </button>
                        )}
                        <button
                          onClick={() => handleDelete(prop._id)}
                          className="btn btn-danger btn-sm ml-1"
                          title="Delete"
                        >
                          <i className="fas fa-trash"></i>
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center py-4">
                      No properties found.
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

export default AdminManageProperties;
