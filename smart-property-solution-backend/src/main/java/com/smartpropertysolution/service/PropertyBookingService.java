package com.smartpropertysolution.service;

import java.util.List;

import com.smartpropertysolution.entity.Property;
import com.smartpropertysolution.entity.PropertyBooking;
import com.smartpropertysolution.entity.PropertyRoomDetail;
import com.smartpropertysolution.entity.PropertySharedRoomBedDetail;
import com.smartpropertysolution.entity.User;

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
