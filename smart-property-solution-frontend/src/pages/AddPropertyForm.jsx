import { useState, useEffect } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";

const AddPropertyForm = () => {
  const [locations, setLocations] = useState([]);
  const navigate = useNavigate();

  const owner = JSON.parse(sessionStorage.getItem("active-owner"));
  const owner_jwtToken = sessionStorage.getItem("owner-jwtToken");

  const retrieveAllLocation = async () => {
    const response = await axios.get(
      "http://localhost:8080/api/location/fetch/all"
    );
    return response.data;
  };

  useEffect(() => {
    const getAllLocation = async () => {
      const resLocation = await retrieveAllLocation();
      if (resLocation) {
        setLocations(resLocation.locations);
      }
    };
    getAllLocation();
  }, []);

  const [selectedImage, setSelectImage] = useState(null);

  const [propertyRequest, setPropertyRequest] = useState({
    name: "",
    description: "",
    address: "",
    locationId: "",
    ownerId: owner.id,
    listingType: "Rent",
    propertyType: "PG",
    priceType: "Monthly",
    price: 0,
    sizeInSqFt: "",
    bhk: 0,
    isPgListing: true,
  });

  const handleInput = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === "isPgListing") {
      const isPg = checked;

      setPropertyRequest({
        ...propertyRequest,
        isPgListing: isPg,
        listingType: "Rent", // PG must always be Rent
        propertyType: "PG", // PG type is always "PG"
        priceType: "Monthly", // PG always monthly Rent
      });
    } else if (name === "listingType") {
      const lt = value;

      setPropertyRequest({
        ...propertyRequest,
        listingType: lt,
        priceType: lt === "Rent" ? "Monthly" : "OneTime", // Rent → Monthly, Sale → OneTime
      });
    } else if (name === "propertyType") {
      // Only allow change when PG is not selected
      if (!propertyRequest.isPgListing) {
        setPropertyRequest({
          ...propertyRequest,
          propertyType: value,
        });
      }
    } else {
      setPropertyRequest({
        ...propertyRequest,
        [name]: type === "checkbox" ? checked : value,
      });
    }
  };

  const saveProperty = (e) => {
    e.preventDefault();
    const formData = new FormData();
    for (const key in propertyRequest) {
      if (key === "isPgListing") {
        // 🔑 change key name here
        formData.append("pgListing", propertyRequest[key] ? "true" : "false");
      } else {
        formData.append(key, propertyRequest[key]);
      }
    }

    formData.append("image", selectedImage);

    axios
      .post("http://localhost:8080/api/property/add", formData)
      .then((resp) => {
        let response = resp.data;
        if (response.success) {
          toast.success(response.responseMessage, { position: "top-center" });
          setTimeout(() => navigate("/home"), 2000);
        } else {
          toast.error(response.responseMessage || "Something went wrong!", {
            position: "top-center",
          });
          setTimeout(() => window.location.reload(true), 2000);
        }
      })
      .catch((error) => {
        console.error(error);
        toast.error("It seems server is down", {
          position: "top-center",
        });
      });
  };

  return (
    <div>
      <div className="mt-2 d-flex aligns-items-center justify-content-center mb-4">
        <div className="card form-card custom-bg" style={{ width: "60rem" }}>
          <div className="container-fluid">
            <div
              className="card-header bg-color custom-bg-text mt-2 text-center"
              style={{ borderRadius: "1em", height: "45px" }}
            >
              <h5 className="card-title">Add Property</h5>
            </div>

            <div className="card-body text-color">
              <form className="row g-3" onSubmit={saveProperty}>
                {/* Basic Fields */}
                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    <b>Property Name</b>
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    name="name"
                    onChange={handleInput}
                    value={propertyRequest.name}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    <b>Property Description</b>
                  </label>
                  <textarea
                    className="form-control"
                    name="description"
                    onChange={handleInput}
                    value={propertyRequest.description}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    <b>Property Location</b>
                  </label>
                  <select
                    name="locationId"
                    onChange={handleInput}
                    className="form-control"
                  >
                    <option value="">Select Location</option>
                    {locations.map((location) => (
                      <option value={location.id} key={location.id}>
                        {location.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    <b>Address</b>
                  </label>
                  <textarea
                    className="form-control"
                    name="address"
                    onChange={handleInput}
                    value={propertyRequest.address}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    <b>Property Image</b>
                  </label>
                  <input
                    className="form-control"
                    type="file"
                    name="image"
                    onChange={(e) => setSelectImage(e.target.files[0])}
                    required
                  />
                </div>

                {/* Extra Fields */}
                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    <b>Listing Type</b>
                  </label>
                  <select
                    name="listingType"
                    className="form-control"
                    onChange={handleInput}
                    value={propertyRequest.listingType}
                    disabled={propertyRequest.isPgListing}
                  >
                    <option value="Rent">Rent</option>
                    <option value="Sale">Sale</option>
                  </select>
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    <b>Property Type</b>
                  </label>
                  <select
                    name="propertyType"
                    className="form-control"
                    onChange={handleInput}
                    value={propertyRequest.propertyType}
                    disabled={propertyRequest.isPgListing}
                  >
                    <option value="">Select Property Type</option>
                    <option value="PG">PG</option>
                    <option value="Flat">Flat</option>
                    <option value="Villa">Villa</option>
                    <option value="Plot">Plot</option>
                  </select>
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    <b>Price Type</b>
                  </label>
                  <select
                    name="priceType"
                    className="form-control"
                    onChange={handleInput}
                    value={propertyRequest.priceType}
                    disabled
                  >
                    <option value="Monthly">Monthly</option>
                    <option value="OneTime">OneTime</option>
                  </select>
                </div>

                {!propertyRequest.isPgListing && (
                  <div className="col-md-6 mb-3">
                    <label className="form-label">
                      <b>Price</b>
                    </label>
                    <input
                      type="number"
                      name="price"
                      className="form-control"
                      value={propertyRequest.price}
                      onChange={handleInput}
                    />
                  </div>
                )}

                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    <b>Size (Sq Ft)</b>
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    className="form-control"
                    name="sizeInSqFt"
                    onChange={handleInput}
                    value={propertyRequest.sizeInSqFt}
                  />
                </div>

                {(propertyRequest.propertyType === "Flat" ||
                  propertyRequest.propertyType === "Villa") && (
                  <div className="col-md-6 mb-3">
                    <label className="form-label">
                      <b>BHK</b>
                    </label>
                    <input
                      type="number"
                      name="bhk"
                      className="form-control"
                      value={propertyRequest.bhk}
                      onChange={handleInput}
                    />
                  </div>
                )}

                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    <b>Is PG Listing?</b>
                  </label>
                  <div className="form-check form-switch">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      name="isPgListing"
                      checked={propertyRequest.isPgListing}
                      onChange={handleInput}
                    />
                    <label className="form-check-label">
                      {propertyRequest.isPgListing ? "Yes" : "No"}
                    </label>
                  </div>
                </div>

                <div className="d-flex aligns-items-center justify-content-center mb-2">
                  <button type="submit" className="btn bg-color custom-bg-text">
                    <b>Add Property</b>
                  </button>
                  <ToastContainer />
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddPropertyForm;
