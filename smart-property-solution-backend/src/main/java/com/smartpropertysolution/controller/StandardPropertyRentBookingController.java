package com.smartpropertysolution.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.smartpropertysolution.dto.BookStandardRoomRequest;
import com.smartpropertysolution.dto.CommonApiResponse;
import com.smartpropertysolution.dto.StandardRentBookingResponse;
import com.smartpropertysolution.resource.StandardBookingResource;

import io.swagger.v3.oas.annotations.Operation;

@RestController
@RequestMapping("api/property/rent/booking")
@CrossOrigin(origins = "http://localhost:3000")
public class StandardPropertyRentBookingController {

    @Autowired
    private StandardBookingResource standardBookingResource;

    @PostMapping("add")
    @Operation(summary = "API to book a standard room/property")
    public ResponseEntity<CommonApiResponse> bookStandardRoom(@RequestBody BookStandardRoomRequest request) {
        return this.standardBookingResource.bookStandardRoom(request);
    }

    @PutMapping("update/status")
    @Operation(summary = "API to update standard booking status")
    public ResponseEntity<CommonApiResponse> updateStandardBookingStatus(@RequestParam("bookingId") int bookingId,
                                                                         @RequestParam("status") String status) {
        return this.standardBookingResource.updateStandardBookingStatus(bookingId, status);
    }

    @GetMapping("availability/check")
	@Operation(summary = "Api to check the availability of property")
	public ResponseEntity<CommonApiResponse> checkRoomAvailability(@RequestParam("propertyId") int propertyId, @RequestParam("startDate") String startDate,
			@RequestParam("endDate") String endDate) {
		return this.standardBookingResource.checkPropertyRentAvailability(propertyId, startDate, endDate);
	}

    
    @GetMapping("fetch/status-wise")
    @Operation(summary = "API to fetch all standard bookings by status")
    public ResponseEntity<StandardRentBookingResponse> fetchAllStandardBookingsByStatus(@RequestParam("status") String status) {
        return this.standardBookingResource.fetchAllStandardBookingsByStatus(status);
    }

    @GetMapping("fetch/owner-wise")
    @Operation(summary = "API to fetch all standard bookings by owner")
    public ResponseEntity<StandardRentBookingResponse> fetchAllStandardBookingsByOwner(@RequestParam("ownerId") Integer ownerId,
                                                                                        @RequestParam("status") String status) {
        return this.standardBookingResource.fetchAllStandardBookingsByOwner(ownerId, status);
    }

    @GetMapping("fetch/guest-wise")
    @Operation(summary = "API to fetch all standard bookings by guest")
    public ResponseEntity<StandardRentBookingResponse> fetchAllStandardBookingsByGuest(@RequestParam("guestId") Integer guestId,
                                                                                        @RequestParam("status") String status) {
        return this.standardBookingResource.fetchAllStandardBookingsByGuest(guestId, status);
    }
}
