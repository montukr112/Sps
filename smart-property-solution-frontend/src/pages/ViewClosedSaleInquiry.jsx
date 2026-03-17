import { useState, useEffect } from "react";
import axios from "axios";
import React from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import { Link } from "react-router-dom";
import { Button, Modal } from "react-bootstrap";

const ViewClosedSaleInquiry = () => {
  const [showNegotiationDetailModal, setShowNegotiationDetailModal] =
    useState(false);

  const handleNegotiationDetailModalClose = () =>
    setShowNegotiationDetailModal(false);
  const handleNegotiationDetailModalShow = () =>
    setShowNegotiationDetailModal(true);

  const [showModal, setShowModal] = useState(false);

  const handleClose = () => setShowModal(false);
  const handleShow = () => setShowModal(true);

  const [showNegotiationsModal, setShowNegotiationsModal] = useState(false);

  const handleNegotiationsClose = () => setShowNegotiationsModal(false);
  const handleNegotiationsShow = () => setShowNegotiationsModal(true);

  const [negotiations, setNegotiations] = useState([]);
  const [negotiation, setNegotiation] = useState({});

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

  const admin = JSON.parse(sessionStorage.getItem("active-admin"));
  const admin_jwtToken = sessionStorage.getItem("admin-jwtToken");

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
      "http://localhost:8080/api/property/sale/all/inquiries?status=Closed",
      {
        headers: {
          Authorization: "Bearer " + admin_jwtToken, // Replace with your actual JWT token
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

  const showNegotiations = (e, negotiations) => {
    setNegotiations(negotiations);
    handleNegotiationsShow();
  };

  const showCompleteNegotiationModal = (e, negotiation) => {
    setNegotiation(negotiation);
    handleNegotiationDetailModalShow();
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

                  <th scope="col">Customer</th>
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
                        <Link
                          to={`/user/guest/${inquiry.customer.id}/profile/detail`}
                        >
                          <b>{inquiry.customer.firstName}</b>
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
                            showNegotiations(e, inquiry.negotiations)
                          }
                          className="btn btn-sm bg-success text-white ms-2"
                        >
                          Negotiations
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
                            if (negotiation.dealStatus === "Booked") {
                              return (
                                <div className="mt-3 mb-4">
                                  <button
                                    type="submit"
                                    class="btn bg-color text-color"
                                    onClick={(e) =>
                                      showCompleteNegotiationModal(
                                        e,
                                        negotiation
                                      )
                                    }
                                  >
                                    Detail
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
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleNegotiationsClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
      <Modal
        show={showNegotiationDetailModal}
        onHide={handleNegotiationDetailModalClose}
        size="md"
      >
        <Modal.Header closeButton className="bg-color custom-bg-text">
          <Modal.Title
            style={{
              borderRadius: "1em",
            }}
          >
            Property Sale Detail!!!
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <h4 className="text-center mb-4">Complete Booking Detail!!!</h4>

          <div className="row">
            <div className="col-md-6 mb-2">
              <b>Offered Amount:</b>
              <span className="ms-2 text-primary">
                ₹{negotiation?.offeredAmount}
              </span>
            </div>
            <div className="col-md-6 mb-2">
              <b>Status:</b>
              <span
                className={`ms-2 fw-bold ${
                  negotiation?.status === "Accepted"
                    ? "text-success"
                    : "text-danger"
                }`}
              >
                {negotiation?.status}
              </span>
            </div>

            <div className="col-md-6 mb-2">
              <b>Customer Message:</b>
              <p className="ms-2">{negotiation?.customerMessage}</p>
            </div>

            <div className="col-md-6 mb-2">
              <b>Owner Reply:</b>
              <p className="ms-2">{negotiation?.ownerReplyMessage}</p>
            </div>

            <div className="col-md-6 mb-2">
              <b>Token Amount Paid:</b>
              <span className="ms-2 fw-bold text-success">
                ₹{negotiation?.tokenAmountPaid}
              </span>
            </div>
            <div className="col-md-6 mb-2">
              <b>Payment ID:</b>
              <span className="ms-2">{negotiation?.tokenPaymentId}</span>
            </div>
            <div className="col-md-6 mb-2">
              <b>Payment Status:</b>
              <span
                className={`ms-2 fw-bold ${
                  negotiation?.tokenPaymentStatus === "Paid"
                    ? "text-success"
                    : "text-danger"
                }`}
              >
                {negotiation?.tokenPaymentStatus}
              </span>
            </div>

            <div className="col-md-6 mb-2">
              <b>Deal Status:</b>
              <span
                className={`ms-2 fw-bold ${
                  negotiation?.dealStatus === "Booked"
                    ? "text-success"
                    : "text-warning"
                }`}
              >
                {negotiation?.dealStatus}
              </span>
            </div>
          </div>
        </Modal.Body>

        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={handleNegotiationDetailModalClose}
          >
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default ViewClosedSaleInquiry;
