package com.realestatemanagement.dao;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.realestatemanagement.entity.BookingPayment;

@Repository
public interface BookingPaymentDao extends JpaRepository<BookingPayment, Integer> {

}
