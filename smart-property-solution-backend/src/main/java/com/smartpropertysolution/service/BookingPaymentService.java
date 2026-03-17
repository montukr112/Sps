package com.realestatemanagement.service;

import com.realestatemanagement.entity.BookingPayment;

public interface BookingPaymentService {

	BookingPayment add(BookingPayment bookingPayment);

	BookingPayment update(BookingPayment bookingPayment);

	BookingPayment getById(int bookingPaymentId);

}
