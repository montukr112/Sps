package com.smartpropertysolution.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.smartpropertysolution.dto.CommonApiResponse;
import com.smartpropertysolution.dto.CreateNegotiationRequest;
import com.smartpropertysolution.dto.OwnerReplyNegotiationRequest;
import com.smartpropertysolution.dto.PropertySaleInquiryResponse;
import com.smartpropertysolution.resource.StandardSaleBookingResource;

import io.swagger.v3.oas.annotations.Operation;

@RestController
@RequestMapping("api/property/sale/")
@CrossOrigin(origins = "http://localhost:3000")
public class StandardPropertySaleNegotionController {

	@Autowired
	private StandardSaleBookingResource saleBookingResource;

	// customer
	@PostMapping("inquiry")
	@Operation(summary = "API to initate the sale negotiation by the customer")
	public ResponseEntity<CommonApiResponse> initiateSaleNegotiation(@RequestBody CreateNegotiationRequest request) {
		return this.saleBookingResource.initiateSaleNegotiation(request);
	}
	
	// customer
	@PostMapping("negotiate")
	@Operation(summary = "API to negotiate for the property ")
	public ResponseEntity<PropertySaleInquiryResponse> customerSaleNegotiation(@RequestBody CreateNegotiationRequest request) {
		return this.saleBookingResource.customerSaleNegotiation(request);
	}

	// customer
	@GetMapping("cancel-deal")
	@Operation(summary = "API to cancel the property deal negotiation")
	public ResponseEntity<CommonApiResponse> cancelNegotiationDeal(@RequestParam("inquiryId") int inquiryId) {
		return this.saleBookingResource.cancelNegotiationDeal(inquiryId);
	}

	// owner
	@PostMapping("owner/reply")
	@Operation(summary = "API for owner to accept/reject a negotiation with reply")
	public ResponseEntity<CommonApiResponse> replyToNegotiationByOwner(
			@RequestBody OwnerReplyNegotiationRequest request) {
		return this.saleBookingResource.replyToNegotiationByOwner(request);
	}

	// customer
	@GetMapping("token/pay")
	@Operation(summary = "Customer pays token and books the property deal")
	public ResponseEntity<CommonApiResponse> payTokenAndBookDeal(@RequestParam("negotiationId") int negotiationId) {
		return this.saleBookingResource.payTokenAmountAndBookDeal(negotiationId);
	}

	// inquiries by the property
	@GetMapping("inquiries")
	@Operation(summary = "Api to fetch all the inquiries of the property")
	public ResponseEntity<PropertySaleInquiryResponse> getpropertySaleInquiries(
			@RequestParam("propertyId") int propertyId) {
		return this.saleBookingResource.getpropertySaleInquiries(propertyId);
	}
	
	@GetMapping("customer/inquiries")
	@Operation(summary = "Api to fetch all the inquiries of the property by the customer")
	public ResponseEntity<PropertySaleInquiryResponse> getpropertySaleInquiriesByCustomer(
			@RequestParam("customerId") int customerId, @RequestParam("status") String status) {
		return this.saleBookingResource.getpropertySaleInquiriesByCustomer(customerId, status);
	}
	
	@GetMapping("owner/inquiries")
	@Operation(summary = "Api to fetch all the inquiries of the property by the owner")
	public ResponseEntity<PropertySaleInquiryResponse> getpropertySaleInquiriesByOwner(
			@RequestParam("ownerId") int ownerId, @RequestParam("status") String status) {
		return this.saleBookingResource.getpropertySaleInquiriesByOwner(ownerId, status);
	}
	
	// by admin
	@GetMapping("all/inquiries")
	@Operation(summary = "Api to fetch all the inquiries of all properties")
	public ResponseEntity<PropertySaleInquiryResponse> getAllPropertySalesInquiries(@RequestParam("status") String status) {
		return this.saleBookingResource.getAllPropertySalesInquiries(status);
	}

}
