package com.smartpropertysolution.dao;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.smartpropertysolution.entity.Property;
import com.smartpropertysolution.entity.StandardRentBooking;
import com.smartpropertysolution.entity.User;

@Repository
public interface StandardRentBookingDao extends JpaRepository<StandardRentBooking, Integer> {

	// Find all bookings made by a customer
	List<StandardRentBooking> findByGuest(User guest);

	// Find all bookings for a specific property
	List<StandardRentBooking> findByProperty(Property property);

	// Find bookings by status (e.g., PENDING, APPROVED)
	List<StandardRentBooking> findByStatus(String status);

	// Find booking by booking ID (if you're using unique string IDs)
	StandardRentBooking findByBookingId(String bookingId);

	// Find active booking for a guest and property (e.g., to avoid duplicate
	// overlapping)
	List<StandardRentBooking> findByGuestAndPropertyAndStatus(User guest, Property property, String status);

	// Optional: Find bookings for a guest where status is not cancelled
	List<StandardRentBooking> findByGuestAndStatusNot(User guest, String status);

	List<StandardRentBooking> findByPropertyAndStatusAndStartDateLessThanEqualAndEndDateGreaterThanEqual(
			Property property, String status, String endDate, String startDate);

	List<StandardRentBooking> findByStatusOrderByIdDesc(String status);

	List<StandardRentBooking> findByPropertyOwnerAndStatusOrderByIdDesc(User owner, String status);

	List<StandardRentBooking> findByGuestAndStatusOrderByIdDesc(User guest, String status);

}
