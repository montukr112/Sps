package com.smartpropertysolution.dto;

import lombok.Data;

@Data
public class BookStandardRoomRequest {

	private Integer guestId; // userId from user table
	
	private Integer propertyId; // property to book
	
	private String startDate; // e.g., "January 2025"
	
	private String endDate; // e.g., "December 2025"

}
