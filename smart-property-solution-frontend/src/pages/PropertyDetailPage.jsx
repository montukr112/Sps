import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import TourCarousel from "./PropertyCarousel";
import { Link } from "react-router-dom";
import { Button, Modal } from "react-bootstrap";

const PropertyDetailPage = () => {
  const { propertyId } = useParams();

  const [showModal, setShowModal] = useState(false);

  const handleClose = () => setShowModal(false);
  const handleShow = () => setShowModal(true);

  const guest = JSON.parse(sessionStorage.getItem("active-guest"));
  const guest_jwtToken = sessionStorage.getItem("guest-jwtToken");

  const owner = JSON.parse(sessionStorage.getItem("active-owner"));
  const owner_jwtToken = sessionStorage.getItem("owner-jwtToken");

  const navigate = useNavigate();

  const [customerInquiry, setCustomerInquiry] = useState({
    propertyId: propertyId,
    customerId: guest?.id,
    offeredAmount: "0.0",
    customerMessage: "",
  });

  const handleChange = (e) => {
    setCustomerInquiry({ ...customerInquiry, [e.target.name]: e.target.value });
  };

  const [property, setProperty] = useState({
    id: "",
    name: "",
    description: "",
    address: "",
    image: "",
    facilities: [
      {
        id: "",
        name: "",
        description: "",
      },
    ],
    owner: {
      id: "",
      firstName: "",
      lastName: "",
      emailId: "",
      phoneNo: "",
    },
    location: {
      id: "",
      name: "",
    },
    rooms: [
      {
        id: "",
        roomNo: "",
        description: "",
        roomFor: "",
        type: "",
        totalBeds: "",
        privateRoomPrice: "",
        sharedRoomOneBedPrice: "",
        sharedRoomBeds: [
          {
            id: "",
            bedNo: "",
          },
        ],
      },
    ],
  });

  const [bookingDetails, setBookingDetails] = useState({
    startMonth: "",
    startYear: "",
    endMonth: "",
    endYear: "",
    propertyId: propertyId,
  });

  const handleBookingChange = (e) => {
    setBookingDetails({ ...bookingDetails, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    const getProperty = async () => {
      const fetchPropertyResponse = await retrieveProperty();
      if (fetchPropertyResponse) {
        setProperty(fetchPropertyResponse.properties[0]);
      }
    };
    getProperty();
  }, []);

  const retrieveProperty = async () => {
    const response = await axios.get(
      "http://localhost:8080/api/property/fetch/id-wise?propertyId=" +
        propertyId
    );
    console.log(response.data);
    return response.data;
  };

  const formatDateFromEpoch = (epochTime) => {
    const date = new Date(Number(epochTime));
    const formattedDate = date.toLocaleString(); // Adjust the format as needed

    return formattedDate;
  };

  const bookPropertyPage = (e) => {
    e.preventDefault();
    if (guest === null) {
      alert("Please login as guest to book an property!!!");
    } else {
      navigate("/property/booking/page", { state: property });
    }
  };

  const checkRoomAvailabity = (e) => {
    e.preventDefault();

    if (
      bookingDetails.startMonth === "" ||
      bookingDetails.startYear === "" ||
      bookingDetails.endYear === "" ||
      bookingDetails.endMonth === ""
    ) {
      alert("Please select the Time Range to check Room Availabity!!!");
    } else {
      let startDate =
        bookingDetails.startMonth + " " + bookingDetails.startYear;
      let endDate = bookingDetails.endMonth + " " + bookingDetails.endYear;

      fetch(
        `http://localhost:8080/api/property/rent/booking/availability/check?propertyId=${bookingDetails.propertyId}&startDate=${startDate}&endDate=${endDate}`,
        {
          method: "GET",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            //    Authorization: "Bearer " + jwtToken,
          },
        }
      )
        .then((result) => {
          console.log("result", result);
          result.json().then((res) => {
            if (res.success) {
              toast.success(res.responseMessage, {
                position: "top-center",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
              });
            } else if (!res.success) {
              toast.error(res.responseMessage, {
                position: "top-center",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
              });
            } else {
              toast.error("It seems server is down", {
                position: "top-center",
                autoClose: 1000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
              });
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
        });
    }
  };

  const bookRoom = (e) => {
    e.preventDefault();

    if (!guest || guest == null) {
      alert("Please Login as Guest to book the property!!!");
    } else if (
      bookingDetails.startMonth === "" ||
      bookingDetails.startYear === "" ||
      bookingDetails.endYear === "" ||
      bookingDetails.endMonth === ""
    ) {
      alert("Please select the Time Range to check Rent Availabity!!!");
    } else {
      let startDate =
        bookingDetails.startMonth + " " + bookingDetails.startYear;
      let endDate = bookingDetails.endMonth + " " + bookingDetails.endYear;

      let data = {
        guestId: guest.id,
        propertyId: property.id,
        startDate: startDate,
        endDate: endDate,
      };

      fetch(`http://localhost:8080/api/property/rent/booking/add`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          //    Authorization: "Bearer " + jwtToken,
        },
        body: JSON.stringify(data),
      })
        .then((result) => {
          console.log("result", result);
          result.json().then((res) => {
            if (res.success) {
              toast.success(res.responseMessage, {
                position: "top-center",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
              });
            } else if (!res.success) {
              toast.error(res.responseMessage, {
                position: "top-center",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
              });
            } else {
              toast.error("It seems server is down", {
                position: "top-center",
                autoClose: 1000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
              });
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
        });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!guest) {
      toast.error("Login as Customer to Inquire for Property!!", {
        position: "top-center",
        autoClose: 1000,
      });
      return;
    }

    fetch("http://localhost:8080/api/property/sale/inquiry", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: "Bearer " + guest_jwtToken,
      },
      body: JSON.stringify(customerInquiry),
    })
      .then((result) => {
        result.json().then((res) => {
          if (res.success) {
            toast.success(res.responseMessage, {
              position: "top-center",
              autoClose: 1000,
            });
            setTimeout(() => {
              navigate("/home");
            }, 1000);
          } else {
            toast.error(res.responseMessage, {
              position: "top-center",
              autoClose: 1000,
            });
          }
        });
      })
      .catch(() => {
        toast.error("It seems server is down", {
          position: "top-center",
          autoClose: 1000,
        });
      });
  };

  return (
    <div className="mb-3">
      <div className="col ml-5 mt-3 ms-5 me-5">
        {/* Company and Employer Details Card */}
        <div className="card rounded-card h-100 shadow-lg ">
          <h2 className="card-title text-center text-color ms-4">
            Property Detail
          </h2>

          <div className="row g-0">
            {/* Left side - Company Details Card */}
            <div className="col-md-6">
              <div className="card-body">
                {/* Left side - Company Logo */}
                <div className="d-flex align-items-center justify-content-center">
                  <img
                    src={"http://localhost:8080/api/property/" + property.image}
                    className="d-block w-100"
                    alt="..."
                    style={{
                      height: "auto",
                      width: "100%",
                      borderRadius: "15px",
                      objectFit: "cover",
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Right side - Property Info Card */}
            <div className="col-md-6 text-dark">
              <div className="card-body text-color">
                <h3 className="card-title d-flex justify-content-between text-color-second">
                  <div>
                    <b>{property.name}</b>
                  </div>
                </h3>
                <p className="card-text text-dark">{property.description}</p>

                <div className="row">
                  <div className="col-md-6 mb-2">
                    <b>Location:</b>
                    <span className="text-color ms-2">
                      {property.location.name}
                    </span>
                  </div>

                  <div className="col-md-6 mb-2">
                    <b>Listing Type:</b>
                    <span className="text-color ms-2">
                      {property.listingType}
                    </span>
                  </div>

                  <div className="col-md-6 mb-2">
                    <b>Property Type:</b>
                    <span className="text-color ms-2">
                      {property.propertyType}
                    </span>
                  </div>

                  <div className="col-md-6 mb-2">
                    <b>Price Type:</b>
                    <span className="text-color ms-2">
                      {property.priceType || "N/A"}
                    </span>
                  </div>

                  {!property.pgListing && (
                    <div className="col-md-6 mb-2">
                      <b>Price:</b>
                      <span className="text-color ms-2">₹{property.price}</span>
                    </div>
                  )}

                  <div className="col-md-6 mb-2">
                    <b>Size (Sq Ft):</b>
                    <span className="text-color ms-2">
                      {property.sizeInSqFt}
                    </span>
                  </div>

                  {(property.propertyType === "Flat" ||
                    property.propertyType === "Villa") && (
                    <div className="col-md-6 mb-2">
                      <b>BHK:</b>
                      <span className="text-color ms-2">{property.bhk}</span>
                    </div>
                  )}

                  <div className="col-md-12 mt-2">
                    <p className="mb-2">
                      <b>Property Address:</b>
                      <span className="text-color ms-2">
                        {property.address}
                      </span>
                    </p>
                  </div>

                  {!property.pgListing && property.listingType === "Sale" && (
                    <div className="col-md-12 mt-2">
                      <p className="mb-2">
                        <b>Status:</b>
                        <span
                          className={`ms-2 fw-bold ${
                            property.soldStatus === "Sold"
                              ? "text-danger"
                              : "text-success"
                          }`}
                        >
                          {property.soldStatus}
                        </span>
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="row g-0">
            <div className="col-md-6 text-dark">
              <div className="card-body">
                <div className="text-left text-color">
                  <h4>Owner Detail</h4>
                </div>
                <div className="row mt-3">
                  <div className="col-md-6">
                    <p className="mb-2">
                      <b>Owner Name:</b>

                      <span className="text-color">
                        {" "}
                        {property.owner.firstName}
                      </span>
                    </p>
                  </div>
                  <div className="col-md-6">
                    <p className="mb-2">
                      <b>Last Name:</b>
                      <span className="text-color">
                        {" "}
                        {property.owner.lastName}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="row mt-3">
                  <div className="col-md-6">
                    <p className="mb-2">
                      <b>Contact No.:</b>

                      <span className="text-color">
                        {" "}
                        {property.owner.phoneNo}
                      </span>
                    </p>
                  </div>
                  <div className="col-md-6">
                    <p className="mb-2">
                      <b>Email Id:</b>
                      <span className="text-color">
                        {" "}
                        {property.owner.emailId}
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-6 text-dark">
              <div className="card-body">
                <div className="text-left text-color">
                  <h4>Facilities</h4>
                </div>

                {property.facilities && property.facilities.length > 0 ? (
                  property.facilities.map((facility, index) => (
                    <div className="row mt-3" key={index}>
                      <div className="col-md-6">
                        <p className="mb-2">
                          <b>Name:</b>
                          <span className="text-color"> {facility.name}</span>
                        </p>
                      </div>
                      <div className="col-md-6">
                        <p className="mb-2">
                          <b>Description:</b>
                          <span className="text-color">
                            {" "}
                            {facility.description}
                          </span>
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-dark">No Facilities added</p>
                )}
              </div>
            </div>
          </div>

          {property.pgListing && (
            <div className="row g-0">
              <div className="col-md-12 text-dark">
                <div className="card-body">
                  <div className="text-center text-color">
                    <h4>Room Details</h4>
                  </div>

                  {/* Check if rooms exist */}
                  {property.rooms && property.rooms.length > 0 ? (
                    <div className="row">
                      {property.rooms.map((room, index) => (
                        <div className="col-md-6 mb-4" key={index}>
                          {/* Wrap card inside Link */}
                          <Link
                            to={{
                              pathname: `/property/${property.id}/room/${room.roomNo}`,
                              state: { property }, // Pass the entire property object as state
                            }}
                            style={{ textDecoration: "none", color: "inherit" }}
                          >
                            <div className="card shadow-sm h-100 border-color shadow-lg">
                              <div className="card-body">
                                <h4 className="card-title text-center">
                                  <b className="text-muted">Room No:</b>{" "}
                                  {room.roomNo}
                                </h4>

                                <div className="row mt-3">
                                  <div className="col-md-6">
                                    <p className="card-text">
                                      <b>Room For:</b> {room.roomFor}
                                    </p>
                                  </div>
                                  <div className="col-md-6">
                                    <p className="card-text">
                                      <b>Type:</b> {room.type}
                                    </p>
                                  </div>
                                </div>

                                <div className="row">
                                  <div className="col-md-6">
                                    <p className="card-text">
                                      <b>Room Price:</b> ₹
                                      {room.type === "Private"
                                        ? room.privateRoomPrice
                                        : room.sharedRoomOneBedPrice}
                                    </p>
                                  </div>

                                  {room.type === "Shared" && (
                                    <div className="col-md-6">
                                      <p className="card-text">
                                        <b>Total Beds:</b> {room.totalBeds}
                                      </p>
                                    </div>
                                  )}
                                </div>

                                {/* Shared Bed Numbers */}
                                {room.type === "Shared" &&
                                  room.sharedRoomBeds?.length > 0 && (
                                    <div className="row">
                                      <div className="col-md-12">
                                        <h6 className="mt-3">
                                          Shared Bed Nos.:
                                        </h6>
                                        <p className="card-text">
                                          {room.sharedRoomBeds
                                            .map((bed, bedIndex) => bed.bedNo)
                                            .join(", ")}
                                        </p>
                                      </div>
                                    </div>
                                  )}
                              </div>
                            </div>
                          </Link>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-dark">No Rooms available</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {!property.pgListing && property.listingType === "Rent" && (
            <div className="row g-0">
              <div className="col-md-12 text-dark">
                <div className="card-body">
                  <div className="text-center text-color">
                    <h4>Booking Details</h4>
                  </div>

                  <div className="card-body">
                    <div className="row">
                      <div className="col-md-6">
                        <label>Start Month</label>
                        <select
                          className="form-select"
                          name="startMonth"
                          value={bookingDetails.startMonth}
                          onChange={handleBookingChange}
                        >
                          <option value="">Select Month</option>
                          <option value="January">January</option>
                          <option value="February">February</option>
                          <option value="March">March</option>
                          <option value="April">April</option>
                          <option value="May">May</option>
                          <option value="June">June</option>
                          <option value="July">July</option>
                          <option value="August">August</option>
                          <option value="September">September</option>
                          <option value="October">October</option>
                          <option value="November">November</option>
                          <option value="December">December</option>
                        </select>
                      </div>

                      <div className="col-md-6">
                        <label>Start Year</label>
                        <select
                          id="startYear"
                          className="form-select"
                          name="startYear"
                          onChange={handleBookingChange}
                        >
                          <option value="">Select Year</option>
                          <option value="2024">2024</option>
                          <option value="2025">2025</option>
                          <option value="2026">2026</option>
                          <option value="2027">2027</option>
                          <option value="2028">2028</option>
                          <option value="2029">2029</option>
                          <option value="2030">2030</option>
                        </select>
                      </div>
                    </div>

                    <div className="row mt-3">
                      <div className="col-md-6">
                        <label>End Month</label>
                        <select
                          className="form-select"
                          name="endMonth"
                          onChange={handleBookingChange}
                        >
                          <option value="">Select Month</option>
                          <option value="January">January</option>
                          <option value="February">February</option>
                          <option value="March">March</option>
                          <option value="April">April</option>
                          <option value="May">May</option>
                          <option value="June">June</option>
                          <option value="July">July</option>
                          <option value="August">August</option>
                          <option value="September">September</option>
                          <option value="October">October</option>
                          <option value="November">November</option>
                          <option value="December">December</option>
                        </select>
                      </div>

                      <div className="col-md-6">
                        <label>End Year</label>
                        <select
                          id="endYear"
                          className="form-select"
                          name="endYear"
                          onChange={handleBookingChange}
                        >
                          <option value="">Select Year</option>
                          <option value="2024">2024</option>
                          <option value="2025">2025</option>
                          <option value="2026">2026</option>
                          <option value="2027">2027</option>
                          <option value="2028">2028</option>
                          <option value="2029">2029</option>
                          <option value="2030">2030</option>
                        </select>
                      </div>
                    </div>

                    {/* Submit Booking Button and Check Room Availability Button */}
                    <div className="mt-4 d-flex justify-content-between">
                      <button
                        className="btn bg-color custom-bg-text"
                        onClick={bookRoom}
                      >
                        Book Room
                      </button>
                      <button
                        className="btn btn-outline-dark ms-2"
                        onClick={checkRoomAvailabity}
                      >
                        Check Room Availability
                      </button>
                      <ToastContainer />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {!property.pgListing && property.listingType === "Sale" && (
            <div className="d-flex justify-content-center">
              <button
                className="btn bg-color custom-bg-text"
                onClick={handleShow}
              >
                Inquire Now
              </button>
            </div>
          )}
        </div>
      </div>

      <Modal show={showModal} onHide={handleClose} size="lg">
        <Modal.Header closeButton className="bg-color custom-bg-text">
          <Modal.Title
            style={{
              borderRadius: "1em",
            }}
          >
            Property Sale Inquiry
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <h3 className="text-center mb-4">Inquire Here....!!!</h3>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="roomNo" className="form-label">
                Offer Amount
              </label>
              <input
                type="number"
                id="offeredAmount"
                name="offeredAmount"
                className="form-control"
                value={customerInquiry.offeredAmount}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="description" className="form-label">
                Message
              </label>
              <textarea
                id="customerMessage"
                name="customerMessage"
                className="form-control"
                value={customerInquiry.customerMessage}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit" className="btn bg-color custom-bg-text w-100">
              Submit
            </button>
            <ToastContainer />
          </form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default PropertyDetailPage;
