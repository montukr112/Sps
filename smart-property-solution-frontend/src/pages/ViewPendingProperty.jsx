import { useState, useEffect } from "react";
import axios from "axios";
import React from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import { Link } from "react-router-dom";

const ViewPendingProperty = () => {
  const [properties, setProperties] = useState([]);

  const admin_jwtToken = sessionStorage.getItem("admin-jwtToken");

  let navigate = useNavigate();

  const [showModal, setShowModal] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState(null);

  const handleView = (property) => {
    setSelectedProperty(property);
    setShowModal(true);
  };

  useEffect(() => {
    const getProperties = async () => {
      const res = await retrieveProperties();
      if (res) {
        setProperties(res.properties);
      }
    };

    getProperties();
  }, []);

  const retrieveProperties = async () => {
    const response = await axios.get(
      "http://localhost:8080/api/property/fetch/all?status=Pending",
      {
        headers: {
          Authorization: "Bearer " + admin_jwtToken, // Replace with your actual JWT token
        },
      }
    );
    console.log(response.data);
    return response.data;
  };

  const updateProperty = (propertyId, status, e) => {
    fetch(
      "http://localhost:8080/api/property/update/status?propertyId=" +
        propertyId +
        "&status=" +
        status,
      {
        method: "PUT",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: "Bearer " + admin_jwtToken,
        },
      }
    )
      .then((result) => {
        result.json().then((res) => {
          if (res.success) {
            toast.success(res.responseMessage, {
              position: "top-center",
              autoClose: 1000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
              progress: undefined,
            });

            setTimeout(() => {
              window.location.reload(true);
            }, 2000); // Redirect after 3 seconds
          } else if (!res.success) {
            toast.error(res.responseMessage, {
              position: "top-center",
              autoClose: 1000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
              progress: undefined,
            });
            setTimeout(() => {
              window.location.reload(true);
            }, 1000); // Redirect after 3 seconds
          }
        });
      })
      .catch((error) => {
        console.error(error);
        toast.error("It seems server is down", {
          position: "top-center",
          autoClose: 1000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
        });
        setTimeout(() => {
          window.location.reload(true);
        }, 1000); // Redirect after 3 seconds
      });
  };

  return (
    <div className="mt-3">
      <div
        className="card form-card ms-2 me-2 mb-5 shadow-lg"
        style={{
          height: "45rem",
        }}
      >
        <div
          className="card-header custom-bg-text text-center bg-color"
          style={{
            borderRadius: "1em",
            height: "50px",
          }}
        >
          <h2>Pending Properties</h2>
        </div>
        <div
          className="card-body"
          style={{
            overflowY: "auto",
          }}
        >
          <div className="table-responsive">
            <table className="table table-hover text-color text-center">
              <thead className="table-bordered border-color bg-color custom-bg-text">
                <tr>
                  <th scope="col">Property</th>
                  <th scope="col">Name</th>
                  <th scope="col">Description</th>
                  <th scope="col">Location</th>
                  <th scope="col">Address</th>
                  <th scope="col">Owner</th>
                  <th scope="col">Action</th>
                </tr>
              </thead>
              <tbody>
                {properties.map((property) => {
                  return (
                    <tr>
                      <td>
                        <img
                          src={
                            "http://localhost:8080/api/property/" +
                            property.image
                          }
                          class="img-fluid"
                          alt="food_pic"
                          style={{
                            maxWidth: "90px",
                          }}
                        />
                      </td>
                      <td>
                        <b>{property.name}</b>
                      </td>
                      <td>
                        <b>{property.description}</b>
                      </td>
                      <td>
                        <b>{property.location.name}</b>
                      </td>
                      <td>
                        <b>{property.address}</b>
                      </td>
                      <td>
                        <Link
                          to={`/user/owner/${property.owner.id}/profile/detail`}
                        >
                          <b>
                            {property.owner.firstName +
                              " " +
                              property.owner.lastName}
                          </b>
                        </Link>
                      </td>

                      <td>
                        <button
                          onClick={() => handleView(property)}
                          className="btn btn-sm btn-warning"
                        >
                          View
                        </button>

                        <button
                          onClick={() =>
                            updateProperty(property.id, "Rejected")
                          }
                          className="btn btn-sm bg-danger text-white ms-2"
                        >
                          Reject
                        </button>

                        <button
                          onClick={() => updateProperty(property.id, "Active")}
                          className="btn btn-sm bg-success text-white ms-2"
                        >
                          Approve
                        </button>

                        <ToastContainer />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {showModal && selectedProperty && (
        <div className="modal show fade d-block" tabIndex="-1">
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header bg-color custom-bg-text">
                <h5 className="modal-title">Property Details</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="row">
                  <div className="col-md-6 text-center">
                    <img
                      src={`http://localhost:8080/api/property/${selectedProperty.image}`}
                      alt="Property"
                      className="img-fluid rounded"
                      style={{ maxHeight: "300px" }}
                    />
                  </div>
                  <div className="col-md-6">
                    <p>
                      <b>Name:</b> {selectedProperty.name}
                    </p>
                    <p>
                      <b>Description:</b> {selectedProperty.description}
                    </p>
                    <p>
                      <b>Address:</b> {selectedProperty.address}
                    </p>
                    <p>
                      <b>Location:</b> {selectedProperty.location.name}
                    </p>
                    <p>
                      <b>Listing Type:</b> {selectedProperty.listingType}
                    </p>
                    <p>
                      <b>Property Type:</b> {selectedProperty.propertyType}
                    </p>
                    <p>
                      <b>Is PG Listing:</b>{" "}
                      {selectedProperty.pgListing ? "Yes" : "No"}
                    </p>
                    <p>
                      <b>Price:</b> ₹{selectedProperty.price}
                    </p>
                    <p>
                      <b>Price Type:</b> {selectedProperty.priceType || "N/A"}
                    </p>
                    <p>
                      <b>Size (Sq Ft):</b> {selectedProperty.sizeInSqFt}
                    </p>
                    {(selectedProperty.propertyType === "Flat" ||
                      selectedProperty.propertyType === "Villa") && (
                      <p>
                        <b>BHK:</b> {selectedProperty.bhk}
                      </p>
                    )}
                    <p>
                      <b>Owner:</b> {selectedProperty.owner.firstName}{" "}
                      {selectedProperty.owner.lastName}
                    </p>
                    <p>
                      <b>Owner Email:</b> {selectedProperty.owner.emailId}
                    </p>
                    <p>
                      <b>Owner Contact:</b> {selectedProperty.owner.phoneNo}
                    </p>
                    <p>
                      <b>Status:</b> {selectedProperty.status}
                    </p>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ViewPendingProperty;
