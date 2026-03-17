package com.smartpropertysolution.dao;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.smartpropertysolution.entity.StandardRentPayment;
import com.smartpropertysolution.entity.StandardRentBooking;

@Repository
public interface StandardRentPaymentDao extends JpaRepository<StandardRentPayment, Integer> {

	// Find all payments for a specific booking
	List<StandardRentPayment> findByBooking(StandardRentBooking booking);

	// Find all payments for a booking and month
	StandardRentPayment findByBookingAndForMonth(StandardRentBooking booking, String forMonth);

	// Find all payments with a specific status (e.g., PENDING, PAID)
	List<StandardRentPayment> findByStatus(String status);

	// Find all payments by booking and status
	List<StandardRentPayment> findByBookingAndStatus(StandardRentBooking booking, String status);

	// Optional: Find payment by Razorpay/Wallet payment ID
	StandardRentPayment findByPaymentId(String paymentId);
}
