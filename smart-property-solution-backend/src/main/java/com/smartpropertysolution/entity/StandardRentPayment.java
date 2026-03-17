package com.smartpropertysolution.entity;

import java.math.BigDecimal;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
public class StandardRentPayment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @JsonIgnore
    @ManyToOne
    @JoinColumn(name = "booking_id")
    private StandardRentBooking booking;

    private String paymentId; // Razorpay Order ID or Wallet transaction ref

    private String forMonth; // Format: "2025-01", "2025-02", etc.

    private BigDecimal amountPaid;

    private String status; // PENDING, PAID, FAILED

    private String paymentType; // WALLET or RAZORPAY

    private String paymentTime; // timestamp
}
