package com.smartpropertysolution.entity;

import java.util.ArrayList;
import java.util.List;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import lombok.Data;

@Data
@Entity
public class PropertySaleInquiry {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int id;

	// Customer who initiated the inquiry
	@ManyToOne
	@JoinColumn(name = "customer_id")
	private User customer;

	// Property being inquired about
	@ManyToOne
	@JoinColumn(name = "property_id")
	private Property property;

	// Inquiry creation timestamp (epoch string)
	private String createdTime;

	// Optional status to represent current state (active/closed/cancelled)
	private String status; // e.g. ACTIVE, CLOSED, CANCELLED

	// List of negotiations made under this inquiry
	@OneToMany(mappedBy = "inquiry", cascade = CascadeType.ALL)
	private List<PropertyNegotiation> negotiations = new ArrayList<>();
}
