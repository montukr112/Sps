package com.smartpropertysolution.resource;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Component;
import org.springframework.util.CollectionUtils;

import com.smartpropertysolution.dao.PropertyNegotiationDao;
import com.smartpropertysolution.dao.PropertySaleInquiryDao;
import com.smartpropertysolution.dto.CommonApiResponse;
import com.smartpropertysolution.dto.CreateNegotiationRequest;
import com.smartpropertysolution.dto.OwnerReplyNegotiationRequest;
import com.smartpropertysolution.dto.PropertySaleInquiryResponse;
import com.smartpropertysolution.entity.Property;
import com.smartpropertysolution.entity.PropertyNegotiation;
import com.smartpropertysolution.entity.PropertySaleInquiry;
import com.smartpropertysolution.entity.User;
import com.smartpropertysolution.service.PropertyService;
import com.smartpropertysolution.service.UserService;
import com.smartpropertysolution.utility.Constants.BookingPaymentStatus;
import com.smartpropertysolution.utility.Constants.PropertyDealStatus;
import com.smartpropertysolution.utility.Constants.PropertyInquiryStatus;
import com.smartpropertysolution.utility.Constants.PropertyNegotiationOfferStatus;
import com.smartpropertysolution.utility.Constants.PropertySoldStatus;
import com.smartpropertysolution.utility.Constants.UserRole;
import com.smartpropertysolution.utility.Helper;

@Component
public class StandardSaleBookingResource {

	private final Logger LOG = LoggerFactory.getLogger(StandardSaleBookingResource.class);

	@Autowired
	private PropertyService propertyService;

	@Autowired
	private UserService userService;

	@Autowired
	private PropertyNegotiationDao propertyNegotiationDao;

	@Autowired
	private PropertySaleInquiryDao propertySaleInquiryDao;

	@Value("${com.smartpropertysolution.property.sale.token}")
	private BigDecimal tokenAmountToPay;

	public ResponseEntity<CommonApiResponse> initiateSaleNegotiation(CreateNegotiationRequest request) {

		LOG.info("Request received for the property sale inquiry");

		CommonApiResponse response = new CommonApiResponse();

		String currentTime = String
				.valueOf(LocalDateTime.now().atZone(ZoneId.systemDefault()).toInstant().toEpochMilli());

		if (request == null) {
			response.setResponseMessage("request is null");
			response.setSuccess(false);

			return new ResponseEntity<CommonApiResponse>(response, HttpStatus.BAD_REQUEST);
		}

		if (request.getCustomerId() == 0) {
			response.setResponseMessage("missing customer id");
			response.setSuccess(false);

			return new ResponseEntity<CommonApiResponse>(response, HttpStatus.BAD_REQUEST);
		}

		if (request.getPropertyId() == 0) {
			response.setResponseMessage("missing property id");
			response.setSuccess(false);

			return new ResponseEntity<CommonApiResponse>(response, HttpStatus.BAD_REQUEST);
		}

		Property property = this.propertyService.getById(request.getPropertyId());

		if (property == null) {
			response.setResponseMessage("property not found!!!");
			response.setSuccess(false);

			return new ResponseEntity<CommonApiResponse>(response, HttpStatus.BAD_REQUEST);
		}

		if (property.getStatus().equals(PropertySoldStatus.SOLD.value())) {
			response.setResponseMessage("property already sold!!!");
			response.setSuccess(false);

			return new ResponseEntity<CommonApiResponse>(response, HttpStatus.BAD_REQUEST);
		}

		User customer = this.userService.getUserById(request.getCustomerId());

		if (customer == null || !customer.getRole().equals(UserRole.ROLE_GUEST.value())) {
			response.setResponseMessage("Customer Not Found");
			response.setSuccess(false);
			return new ResponseEntity<CommonApiResponse>(response, HttpStatus.BAD_REQUEST);
		}

		PropertySaleInquiry saleInquiry = new PropertySaleInquiry();
		saleInquiry.setCreatedTime(currentTime);
		saleInquiry.setCustomer(customer);
		saleInquiry.setProperty(property);
		saleInquiry.setStatus(PropertyInquiryStatus.ACTIVE.value());

		PropertySaleInquiry updatedInquiry = this.propertySaleInquiryDao.save(saleInquiry);

		PropertyNegotiation negotiation = new PropertyNegotiation();
		negotiation.setCustomerMessage(request.getCustomerMessage());
		negotiation.setOfferedAmount(request.getOfferedAmount());
		negotiation.setDealStatus(PropertyDealStatus.PENDING.value());
		negotiation.setOfferTime(currentTime);
		negotiation.setStatus(PropertyNegotiationOfferStatus.PENDING.value());
		negotiation.setTokenPaymentStatus(PropertyNegotiationOfferStatus.PENDING.value());
		negotiation.setInquiry(updatedInquiry);

		PropertyNegotiation addedNegotiation = this.propertyNegotiationDao.save(negotiation);

		if (addedNegotiation == null) {
			response.setResponseMessage("Failed to intiate the negotiation!!!");
			response.setSuccess(false);
			return new ResponseEntity<CommonApiResponse>(response, HttpStatus.BAD_REQUEST);
		}

		response.setResponseMessage("Property Sale Negotiation initiated successful!!!");
		response.setSuccess(true);

		return new ResponseEntity<CommonApiResponse>(response, HttpStatus.OK);
	}

	public ResponseEntity<PropertySaleInquiryResponse> customerSaleNegotiation(CreateNegotiationRequest request) {

		LOG.info("Request received for the property sale negotiation by the customer");

		PropertySaleInquiryResponse response = new PropertySaleInquiryResponse();

		String currentTime = String
				.valueOf(LocalDateTime.now().atZone(ZoneId.systemDefault()).toInstant().toEpochMilli());

		if (request == null) {
			response.setResponseMessage("request is null");
			response.setSuccess(false);

			return new ResponseEntity<PropertySaleInquiryResponse>(response, HttpStatus.BAD_REQUEST);
		}

		if (request.getCustomerId() == 0) {
			response.setResponseMessage("missing customer id");
			response.setSuccess(false);

			return new ResponseEntity<PropertySaleInquiryResponse>(response, HttpStatus.BAD_REQUEST);
		}

		if (request.getInquiryId() == 0) {
			response.setResponseMessage("missing property inquiry id");
			response.setSuccess(false);

			return new ResponseEntity<PropertySaleInquiryResponse>(response, HttpStatus.BAD_REQUEST);
		}

		PropertySaleInquiry inquiry = this.propertySaleInquiryDao.findById(request.getInquiryId()).orElse(null);

		if (inquiry == null) {
			response.setResponseMessage("Inquiry not found!!!");
			response.setSuccess(false);

			return new ResponseEntity<PropertySaleInquiryResponse>(response, HttpStatus.BAD_REQUEST);
		}

		if (!inquiry.getStatus().equals(PropertyInquiryStatus.ACTIVE.value())) {
			response.setResponseMessage("Property Inquiry is CLOSED!!!");
			response.setSuccess(false);

			return new ResponseEntity<PropertySaleInquiryResponse>(response, HttpStatus.BAD_REQUEST);
		}

		User customer = this.userService.getUserById(request.getCustomerId());

		if (customer == null || !customer.getRole().equals(UserRole.ROLE_GUEST.value())) {
			response.setResponseMessage("Customer Not Found");
			response.setSuccess(false);
			return new ResponseEntity<PropertySaleInquiryResponse>(response, HttpStatus.BAD_REQUEST);
		}

		PropertyNegotiation negotiation = new PropertyNegotiation();
		negotiation.setCustomerMessage(request.getCustomerMessage());
		negotiation.setOfferedAmount(request.getOfferedAmount());
		negotiation.setDealStatus(PropertyDealStatus.PENDING.value());
		negotiation.setOfferTime(currentTime);
		negotiation.setStatus(PropertyNegotiationOfferStatus.PENDING.value());
		negotiation.setTokenPaymentStatus(PropertyNegotiationOfferStatus.PENDING.value());
		negotiation.setInquiry(inquiry);

		PropertyNegotiation addedNegotiation = this.propertyNegotiationDao.save(negotiation);

		if (addedNegotiation == null) {
			response.setResponseMessage("Failed to intiate the negotiation!!!");
			response.setSuccess(false);
			return new ResponseEntity<PropertySaleInquiryResponse>(response, HttpStatus.BAD_REQUEST);
		}

		response.setResponseMessage("Property Sale Negotiation added successful!!!");
		response.setSuccess(true);

		return new ResponseEntity<PropertySaleInquiryResponse>(response, HttpStatus.OK);
	}

	public ResponseEntity<CommonApiResponse> cancelNegotiationDeal(int negotiationId) {

		LOG.info("Request received to cancel the property sale negotiation");

		CommonApiResponse response = new CommonApiResponse();

		if (negotiationId == 0) {
			response.setResponseMessage("Sale Inquiry not found!!!");
			response.setSuccess(false);

			return new ResponseEntity<CommonApiResponse>(response, HttpStatus.BAD_REQUEST);
		}

		PropertySaleInquiry inquiry = this.propertySaleInquiryDao.findById(negotiationId).orElse(null);

		if (inquiry == null) {
			response.setResponseMessage("Inquiry not found!!!");
			response.setSuccess(false);
			return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
		}

		inquiry.setStatus(PropertyInquiryStatus.CANCELLED.value());

		propertySaleInquiryDao.save(inquiry);

		response.setResponseMessage("Sale Inquiry cancelled successfully!");
		response.setSuccess(true);

		return new ResponseEntity<>(response, HttpStatus.OK);
	}

	public ResponseEntity<CommonApiResponse> replyToNegotiationByOwner(OwnerReplyNegotiationRequest request) {

		LOG.info("Request received to reply to the property negotiation by owner");

		CommonApiResponse response = new CommonApiResponse();

		if (request == null || request.getNegotiationId() == 0 || request.getStatus() == null) {
			response.setResponseMessage("Missing required fields");
			response.setSuccess(false);
			return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
		}

		PropertyNegotiation negotiation = this.propertyNegotiationDao.findById(request.getNegotiationId()).orElse(null);

		if (negotiation == null) {
			response.setResponseMessage("Negotiation not found");
			response.setSuccess(false);
			return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
		}

		if (!request.getStatus().equalsIgnoreCase(PropertyNegotiationOfferStatus.ACCEPTED.value())
				&& !request.getStatus().equalsIgnoreCase(PropertyNegotiationOfferStatus.REJECTED.value())) {

			response.setResponseMessage("Invalid status, must be ACCEPTED or REJECTED");
			response.setSuccess(false);
			return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
		}

		String currentTime = String
				.valueOf(LocalDateTime.now().atZone(ZoneId.systemDefault()).toInstant().toEpochMilli());

		negotiation.setStatus(request.getStatus());
		negotiation.setOwnerReplyMessage(request.getOwnerReplyMessage());
		negotiation.setResponseTime(currentTime);

		this.propertyNegotiationDao.save(negotiation);

		response.setResponseMessage("Owner response saved successfully!");
		response.setSuccess(true);
		return new ResponseEntity<>(response, HttpStatus.OK);
	}

	public ResponseEntity<CommonApiResponse> payTokenAmountAndBookDeal(int negotiationId) {

		LOG.info("Token payment and booking deal request received");

		CommonApiResponse response = new CommonApiResponse();

		if (negotiationId == 0) {
			response.setResponseMessage("Negotiation ID missing");
			response.setSuccess(false);
			return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
		}

		PropertyNegotiation negotiation = propertyNegotiationDao.findById(negotiationId).orElse(null);
		if (negotiation == null) {
			response.setResponseMessage("Negotiation not found");
			response.setSuccess(false);
			return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
		}

		if (!PropertyNegotiationOfferStatus.ACCEPTED.value().equals(negotiation.getStatus())) {
			response.setResponseMessage("Negotiation is not in ACCEPTED status");
			response.setSuccess(false);
			return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
		}

		if (BookingPaymentStatus.PAID.value().equals(negotiation.getTokenPaymentStatus())) {
			response.setResponseMessage("Token already paid");
			response.setSuccess(false);
			return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
		}

		User customer = negotiation.getInquiry().getCustomer();
		User owner = negotiation.getInquiry().getProperty().getOwner();

		if (customer.getWalletAmount() == null || customer.getWalletAmount().compareTo(tokenAmountToPay) < 0) {
			response.setResponseMessage("Insufficient balance in customer's wallet");
			response.setSuccess(false);
			return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
		}

		// Proceed with payment
		customer.setWalletAmount(customer.getWalletAmount().subtract(tokenAmountToPay));
		owner.setWalletAmount(owner.getWalletAmount().add(tokenAmountToPay));

		String currentTime = String
				.valueOf(LocalDateTime.now().atZone(ZoneId.systemDefault()).toInstant().toEpochMilli());

		negotiation.setTokenAmountPaid(tokenAmountToPay);
		negotiation.setTokenPaymentId(Helper.generateBookingPaymentId());
		negotiation.setTokenPaymentStatus(BookingPaymentStatus.PAID.value());
		negotiation.setTokenPaymentTime(currentTime);
		negotiation.setDealStatus(PropertyDealStatus.BOOKED.value());

		Property property = negotiation.getInquiry().getProperty();
		property.setSoldStatus(PropertySoldStatus.SOLD.value());

		// Save updates
		userService.updateUser(customer);
		userService.updateUser(owner);
		propertyNegotiationDao.save(negotiation);
		propertyService.updateProperty(property);

		PropertySaleInquiry saleInquiry = negotiation.getInquiry();
		saleInquiry.setStatus(PropertyInquiryStatus.CLOSED.value());
		propertySaleInquiryDao.save(saleInquiry);

		response.setResponseMessage("Token paid and property deal booked successfully!");
		response.setSuccess(true);
		return new ResponseEntity<>(response, HttpStatus.OK);
	}

	public ResponseEntity<PropertySaleInquiryResponse> getpropertySaleInquiries(int propertyId) {

		LOG.info("Request received for fetching all property inquiries");

		PropertySaleInquiryResponse response = new PropertySaleInquiryResponse();

		if (propertyId == 0) {
			response.setResponseMessage("missing input");
			response.setSuccess(false);

			return new ResponseEntity<PropertySaleInquiryResponse>(response, HttpStatus.BAD_REQUEST);
		}

		Property property = this.propertyService.getById(propertyId);

		if (property == null) {
			response.setResponseMessage("property not found!!!");
			response.setSuccess(false);

			return new ResponseEntity<PropertySaleInquiryResponse>(response, HttpStatus.BAD_REQUEST);
		}

		List<PropertySaleInquiry> inquiries = new ArrayList<>();

		inquiries = this.propertySaleInquiryDao.findByPropertyOrderByIdDesc(property);

		if (CollectionUtils.isEmpty(inquiries)) {
			response.setResponseMessage("No Inquiries found for the property!!!");
			response.setSuccess(false);

			return new ResponseEntity<PropertySaleInquiryResponse>(response, HttpStatus.OK);
		}

		response.setInquiries(inquiries);
		response.setResponseMessage("Property Inquiries fetched successful");
		response.setSuccess(true);

		return new ResponseEntity<PropertySaleInquiryResponse>(response, HttpStatus.OK);
	}

	public ResponseEntity<PropertySaleInquiryResponse> getpropertySaleInquiriesByCustomer(int customerId, String status) {

		LOG.info("Request received for fetching all property inquiries BY CUSTOMER");

		PropertySaleInquiryResponse response = new PropertySaleInquiryResponse();

		if (customerId == 0) {
			response.setResponseMessage("missing input");
			response.setSuccess(false);

			return new ResponseEntity<PropertySaleInquiryResponse>(response, HttpStatus.BAD_REQUEST);
		}

		User customer = this.userService.getUserById(customerId);

		if (customer == null) {
			response.setResponseMessage("customer not found!!!");
			response.setSuccess(false);

			return new ResponseEntity<PropertySaleInquiryResponse>(response, HttpStatus.BAD_REQUEST);
		}

		List<PropertySaleInquiry> inquiries = new ArrayList<>();

		inquiries = this.propertySaleInquiryDao.findByCustomerAndStatusOrderByIdDesc(customer, status);

		if (CollectionUtils.isEmpty(inquiries)) {
			response.setResponseMessage("No Inquiries by the customer!!!");
			response.setSuccess(false);

			return new ResponseEntity<PropertySaleInquiryResponse>(response, HttpStatus.OK);
		}

		response.setInquiries(inquiries);
		response.setResponseMessage("Customer Property Inquiries fetched successful");
		response.setSuccess(true);

		return new ResponseEntity<PropertySaleInquiryResponse>(response, HttpStatus.OK);
	}

	public ResponseEntity<PropertySaleInquiryResponse> getpropertySaleInquiriesByOwner(int ownerId, String status) {

		LOG.info("Request received for fetching all property inquiries BY OWNER");

		PropertySaleInquiryResponse response = new PropertySaleInquiryResponse();

		if (ownerId == 0) {
			response.setResponseMessage("missing input");
			response.setSuccess(false);

			return new ResponseEntity<PropertySaleInquiryResponse>(response, HttpStatus.BAD_REQUEST);
		}

		User owner = this.userService.getUserById(ownerId);

		if (owner == null) {
			response.setResponseMessage("owner not found!!!");
			response.setSuccess(false);

			return new ResponseEntity<PropertySaleInquiryResponse>(response, HttpStatus.BAD_REQUEST);
		}

		List<PropertySaleInquiry> inquiries = new ArrayList<>();

		inquiries = this.propertySaleInquiryDao.findByOwnerAndStatusOrderByIdDesc(owner, status);

		if (CollectionUtils.isEmpty(inquiries)) {
			response.setResponseMessage("No Inquiries by the owner!!!");
			response.setSuccess(false);

			return new ResponseEntity<PropertySaleInquiryResponse>(response, HttpStatus.OK);
		}

		response.setInquiries(inquiries);
		response.setResponseMessage("Owner Property Inquiries fetched successful");
		response.setSuccess(true);

		return new ResponseEntity<PropertySaleInquiryResponse>(response, HttpStatus.OK);
	}

	public ResponseEntity<PropertySaleInquiryResponse> getAllPropertySalesInquiries(String status) {

		LOG.info("Request received for fetching all property inquiries");

		PropertySaleInquiryResponse response = new PropertySaleInquiryResponse();

		List<PropertySaleInquiry> inquiries = new ArrayList<>();

		inquiries = this.propertySaleInquiryDao.findByStatusOrderByIdDesc(status);

		if (CollectionUtils.isEmpty(inquiries)) {
			response.setResponseMessage("No Inquiries for any property!!!");
			response.setSuccess(false);

			return new ResponseEntity<PropertySaleInquiryResponse>(response, HttpStatus.OK);
		}

		response.setInquiries(inquiries);
		response.setResponseMessage("Property Inquiries fetched successful");
		response.setSuccess(true);

		return new ResponseEntity<PropertySaleInquiryResponse>(response, HttpStatus.OK);
	}

}
