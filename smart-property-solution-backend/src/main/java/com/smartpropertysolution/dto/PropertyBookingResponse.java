package com.realestatemanagement.dto;

import java.util.ArrayList;
import java.util.List;

import com.realestatemanagement.entity.PropertyBooking;

import lombok.Data;

@Data
public class PropertyBookingResponse extends CommonApiResponse {

	private List<PropertyBooking> bookings = new ArrayList<>();

}
