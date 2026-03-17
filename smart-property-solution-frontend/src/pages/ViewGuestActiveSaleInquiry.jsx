import { useState, useEffect } from "react";
import axios from "axios";
import React from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import { Link } from "react-router-dom";
import { Button, Modal } from "react-bootstrap";

const ViewGuestActiveSaleInquiry = () => {
  const [showModal, setShowModal] = useState(false);

  const handleClose = () => setShowModal(false);
  const handleShow = () => setShowModal(true);

  const [showNegotiationsModal, setShowNegotiationsModal] = useState(false);

  const handleNegotiationsClose = () => setShowNegotiationsModal(false);
  const handleNegotiationsShow = () => setShowNegotiationsModal(true);

  const [showAddOfferModal, setShowAddOfferModal] = useState(false);

  const handleAddOfferModalClose = () => setShowAddOfferModal(false);
  const handleAddOfferModalShow = () => setShowAddOfferModal(true);

  const [negotiations, setNegotiations] = useState([]);

  const [inquiry, setInquiry] = useState({});

  const [negotiation, setNegotiation] = useState({});

  const [customerNegotiate, setCustomerNegotiate] = useState({
    inquiryId: "",
    customerId: "",
    offeredAmount: "0.0",
    customerMessage: "",
  });

  const handleChange = (e) => {
    setCustomerNegotiate({
      ...customerNegotiate,
      [e.target.name]: e.target.value,
    });
  };

  const [inquiries, setInquiries] = useState([
    {
      customer: { id: "", firstName: "" },
      property: {
        owner: { id: "", firstName: "" },
        name: "",
        image: "",
        location: { name: "" },
      },
      negotiations: [
        {
          offeredAmount: "",
          customerMessage: "",
          offerTime: "",
          status: "",
          ownerReplyMessage: "",
          responseTime: "",
          tokenAmountPaid: "",
          tokenPaymentId: "",
          tokenPaymentStatus: "",
          tokenPaymentTime: "",
          dealStatus: "",
        },
      ],
    },
  ]);

  const guest = JSON.parse(sessionStorage.getItem("active-guest"));
  const guest_jwtToken = sessionStorage.getItem("guest-jwtToken");

  let navigate = useNavigate();

  useEffect(() => {
    const getBookings = async () => {
      const res = await retrieveInquiries();
      if (res) {
        setInquiries(res.inquiries);
      }
    };

    getBookings();
  }, []);

  const retrieveInquiries = async () => {
    const response = await axios.get(
      "http://localhost:8080/api/property/sale/customer/inquiries?status=Active&customerId=" +
        guest.id,
      {
        headers: {
          Authorization: "Bearer " + guest_jwtToken, // Replace with your actual JWT token
        },
      }
    );

    return response.data;
  };

  const formatDateFromEpoch = (epochTime) => {
    const date = new Date(Number(epochTime));
    const formattedDate = date.toLocaleString(); // Adjust the format as needed

    return formattedDate;
  };

  const showNegotiations = (e, negotiations, inquiry) => {
    setNegotiations(negotiations);
    setInquiry(inquiry);
    handleNegotiationsShow();
  };

  const showAddOfferForm = () => {
    handleAddOfferModalShow();
  };

  const payTokenAndBookDeal = (e, negotiationId) => {
    e.preventDefault();
    if (negotiationId === "" || negotiationId === 0) {
      toast.error("Negotiation ID missing", {
        position: "top-center",
        autoClose: 1000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
      });
      return;
    }

    fetch(
      "http://localhost:8080/api/property/sale/token/pay?negotiationId=" +
        negotiationId,
      {
        method: "GET",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: "Bearer " + guest_jwtToken,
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
            // setTimeout(() => {
            //   window.location.reload(true);
            // }, 1000); // Redirect after 3 seconds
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
        // setTimeout(() => {
        //   window.location.reload(true);
        // }, 1000); // Redirect after 3 seconds
      });
  };

  const cancelInquiry = (e, inquiryId) => {
    e.preventDefault();
    if (!inquiryId) {
      toast.error("Missing Inquiry ID!!", {
        position: "top-center",
        autoClose: 1000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
      });
      return;
    }

    fetch(
      "http://localhost:8080/api/property/sale/cancel-deal?inquiryId=" +
        inquiryId,
      {
        method: "GET",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: "Bearer " + guest_jwtToken,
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
            // setTimeout(() => {
            //   window.location.reload(true);
            // }, 1000); // Redirect after 3 seconds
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
        // setTimeout(() => {
        //   window.location.reload(true);
        // }, 1000); // Redirect after 3 seconds
      });
  };

  const addOffer = (e) => {
    e.preventDefault();

    if (!guest) {
      toast.error("Login as Customer to add offer for Property!!", {
        position: "top-center",
        autoClose: 1000,
      });
      return;
    }

    fetch("http://localhost:8080/api/property/sale/negotiate", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: "Bearer " + guest_jwtToken,
      },
      body: JSON.stringify({
        inquiryId: inquiry.id,
        customerId: guest.id,
        offeredAmount: customerNegotiate.offeredAmount,
        customerMessage: customerNegotiate.customerMessage,
      }),
    })
      .then((result) => {
        result.json().then((res) => {
          if (res.success) {
            toast.success(res.responseMessage, {
              position: "top-center",
              autoClose: 1000,
            });
            setTimeout(() => {
              window.location.reload(true);
            }, 2000); // Redirect after 3 seconds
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
          <h2>Active Sale Inquiries</h2>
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
                  <th scope="col">Inquiry ID</th>
                  <th scope="col">Property</th>
                  <th scope="col">Owner</th>
                  <th scope="col">Inquiry Time</th>
                  <th scope="col">Status</th>
                  <th scope="col">Negotiations</th>
                </tr>
              </thead>
              <tbody>
                {inquiries.map((inquiry) => {
                  return (
                    <tr>
                      <td>
                        <b>{inquiry.id}</b>
                      </td>
                      <td>
                        <Link to={`/property/${inquiry.property.id}/detail`}>
                          <img
                            src={
                              "http://localhost:8080/api/property/" +
                              inquiry.property.image
                            }
                            class="img-fluid"
                            alt="property_pic"
                            style={{
                              maxWidth: "90px",
                            }}
                          />
                        </Link>
                      </td>

                      <td>
                        <Link
                          to={`/user/owner/${inquiry.property.owner.id}/profile/detail`}
                        >
                          <b>{inquiry.property.owner.firstName}</b>
                        </Link>
                      </td>

                      <td>
                        <b>{formatDateFromEpoch(inquiry.createdTime)}</b>
                      </td>

                      <td>
                        <b>{inquiry.status}</b>
                      </td>

                      <td>
                        <button
                          onClick={(e) =>
                            showNegotiations(e, inquiry.negotiations, inquiry)
                          }
                          className="btn btn-sm bg-success text-white ms-2"
                        >
                          Negotiations
                        </button>

                        {(() => {
                          if (inquiry.status !== "Closed") {
                            return (
                              <button
                                onClick={(e) => cancelInquiry(e, inquiry.id)}
                                className="btn btn-sm bg-danger text-white ms-2"
                              >
                                Cancel
                              </button>
                            );
                          }
                        })()}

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
      <Modal
        show={showNegotiationsModal}
        onHide={handleNegotiationsClose}
        size="lg"
      >
        <Modal.Header closeButton className="bg-color custom-bg-text">
          <Modal.Title
            style={{
              borderRadius: "1em",
            }}
          >
            Customer Offers!!!
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="table-responsive">
            <table className="table table-hover text-color text-center">
              <thead className="table-bordered border-color bg-color custom-bg-text">
                <tr>
                  <th scope="col">Offer Amount</th>
                  <th scope="col">Customer Message</th>
                  <th scope="col">Offer Time</th>
                  <th scope="col">Owner Reply</th>
                  <th scope="col">Response Time</th>
                  <th scope="col">Status</th>
                  <th scope="col">Deal Status</th>
                  <th scope="col">Action</th>
                </tr>
              </thead>
              <tbody>
                {negotiations.map((negotiation) => {
                  return (
                    <tr>
                      <td>
                        <b>{negotiation.offeredAmount}</b>
                      </td>
                      <td>
                        <b>{negotiation.customerMessage}</b>
                      </td>
                      <td>
                        <b>
                          {negotiation.offerTime
                            ? formatDateFromEpoch(negotiation.offerTime)
                            : "-"}
                        </b>
                      </td>
                      <td>
                        <b>
                          {negotiation.ownerReplyMessage
                            ? negotiation.ownerReplyMessage
                            : "-"}
                        </b>
                      </td>

                      <td>
                        <b>
                          {negotiation.responseTime
                            ? formatDateFromEpoch(negotiation.responseTime)
                            : "-"}
                        </b>
                      </td>
                      <td>
                        <b>{negotiation.status}</b>
                      </td>
                      <td>
                        <b>{negotiation.dealStatus}</b>
                      </td>
                      <td>
                        <b>
                          {(() => {
                            if (
                              negotiation.status === "Accepted" &&
                              negotiation.dealStatus !== "Booked"
                            ) {
                              return (
                                <div className="mt-3 mb-4">
                                  <button
                                    type="submit"
                                    class="btn bg-color text-color"
                                    onClick={(e) =>
                                      payTokenAndBookDeal(e, negotiation.id)
                                    }
                                  >
                                    Pay Token And Book
                                  </button>
                                </div>
                              );
                            }
                          })()}
                        </b>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            {(() => {
              if (inquiry.status !== "Closed") {
                return (
                  <div className="mt-3 mb-4">
                    <button
                      type="submit"
                      class="btn bg-color text-color"
                      onClick={(e) => showAddOfferForm()}
                    >
                      Add Offer
                    </button>
                  </div>
                );
              }
            })()}
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleNegotiationsClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
      {/* for adding more offer */}
      <Modal
        show={showAddOfferModal}
        onHide={handleAddOfferModalClose}
        size="md"
      >
        <Modal.Header closeButton className="bg-color custom-bg-text">
          <Modal.Title
            style={{
              borderRadius: "1em",
            }}
          >
            Customer Offer!!!
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {/* form to reply for the customer offer by owner */}

          <h3 className="text-center mb-4">Add Offer Here....!!!</h3>
          <form onSubmit={addOffer}>
            <div className="mb-3">
              <label htmlFor="roomNo" className="form-label">
                Offer Amount
              </label>
              <input
                type="number"
                id="offeredAmount"
                name="offeredAmount"
                className="form-control"
                value={customerNegotiate.offeredAmount}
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
                value={customerNegotiate.customerMessage}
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
          <Button variant="secondary" onClick={handleAddOfferModalClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default ViewGuestActiveSaleInquiry;
