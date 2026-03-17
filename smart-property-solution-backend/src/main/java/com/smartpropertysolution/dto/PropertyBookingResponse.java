package com.smartpropertysolution.dto;

import java.util.ArrayList;
import java.util.List;

import com.smartpropertysolution.entity.PropertyBooking;

import lombok.Data;

@Data
public class PropertyBookingResponse extends CommonApiResponse {

	private List<PropertyBooking> bookings = new ArrayList<>();

}
