package com.smartpropertysolution.entity;

import java.math.BigDecimal;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import lombok.Data;

@Data
@Entity
public class PropertyNegotiation {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int id;

	// Offer amount proposed by the customer
	private BigDecimal offeredAmount;

	// Optional: message by customer
	private String customerMessage;

	// Owner’s decision on this offer: ACCEPTED / REJECTED / PENDING
	private String status; // use enum if needed

	// Owner's reply message (reason or confirmation)
	private String ownerReplyMessage;

	// Timestamps
	private String offerTime;

	private String responseTime;

	private BigDecimal tokenAmountPaid;

	private String tokenPaymentId;

	private String tokenPaymentStatus; // PENDING, PAID, FAILED

	private String tokenPaymentTime; // epoch time

	private String dealStatus; // BOOKED, CANCELLED, DEAL_FAILED

	@JsonIgnore
	@ManyToOne
	@JoinColumn(name = "inquiry_id")
	private PropertySaleInquiry inquiry;

}
