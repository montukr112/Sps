package com.smartpropertysolution.service;

import com.smartpropertysolution.entity.BookingPayment;

public interface BookingPaymentService {

	BookingPayment add(BookingPayment bookingPayment);

	BookingPayment update(BookingPayment bookingPayment);

	BookingPayment getById(int bookingPaymentId);

}
