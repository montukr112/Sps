package com.realestatemanagement.service;

import java.util.List;

import com.realestatemanagement.entity.Property;
import com.realestatemanagement.entity.PropertyBooking;
import com.realestatemanagement.entity.PropertyRoomDetail;
import com.realestatemanagement.entity.PropertySharedRoomBedDetail;
import com.realestatemanagement.entity.User;

public interface PropertyBookingService {

	PropertyBooking addBooking(PropertyBooking booking);

	PropertyBooking getById(int bookingId);

	List<PropertyBooking> getByPropertyAndRoomDetailAndRoomTypeAndStatusAndStartDateLessThanEqualAndEndDateGreaterThanEqual(
			Property property, PropertyRoomDetail roomDetail, String roomType, String status, String endDate,
			String startDate);

	List<PropertyBooking> getByPropertyAndRoomDetailAndRoomTypeAndBedDetailAndStatusAndStartDateGreaterThanEqualAndEndDateLessThanEqual(
			Property property, PropertyRoomDetail roomDetail, String roomType, PropertySharedRoomBedDetail bedDetail,
			String status, String endDate, String startDate);

	List<PropertyBooking> findByStatusOrderByIdDesc(String status);

	List<PropertyBooking> findByOwnerAndStatusOrderByIdDesc(User owner, String status);

	List<PropertyBooking> findByGuestAndStatusOrderByIdDesc(User owner, String status);

}
