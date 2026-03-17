package com.smartpropertysolution.dto;

import java.util.ArrayList;
import java.util.List;

import com.smartpropertysolution.entity.StandardRentBooking;

import lombok.Data;

@Data
public class StandardRentBookingResponse extends CommonApiResponse {

	private List<StandardRentBooking> bookings = new ArrayList<>();

}