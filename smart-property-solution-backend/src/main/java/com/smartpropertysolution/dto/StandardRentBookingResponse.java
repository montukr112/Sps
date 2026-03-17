package com.realestatemanagement.dto;

import java.util.ArrayList;
import java.util.List;

import com.realestatemanagement.entity.StandardRentBooking;

import lombok.Data;

@Data
public class StandardRentBookingResponse extends CommonApiResponse {

	private List<StandardRentBooking> bookings = new ArrayList<>();

}