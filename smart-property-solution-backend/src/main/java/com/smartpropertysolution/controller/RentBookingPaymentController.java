package com.smartpropertysolution.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.smartpropertysolution.dto.CommonApiResponse;
import com.smartpropertysolution.resource.StandardBookingResource;

import io.swagger.v3.oas.annotations.Operation;

@RestController
@RequestMapping("api/booking/rent/payment")
@CrossOrigin(origins = "http://localhost:3000")
public class RentBookingPaymentController {

	@Autowired
	private StandardBookingResource standardBookingResource;

	@GetMapping
	@Operation(summary = "Api to pay for the booking month by the guest")
	public ResponseEntity<CommonApiResponse> payForTheBooking(@RequestParam("userId") int userId,
			@RequestParam("bookingId") int bookingId, @RequestParam("paymentId") int paymentId) {
		return this.standardBookingResource.payForRentBooking(userId, bookingId, paymentId);
	}

}
