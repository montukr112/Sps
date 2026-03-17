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
public class Property {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int id;

	private String name;
	private String description;
	private String address;
	private String image;

	// New Fields 🔽
	private String listingType; // "RENT" or "SALE"
	private String propertyType; // "PG", "Flat", "Villa", "Plot", etc.
	private String priceType; // "Monthly" or "OneTime"
	private double price; // If it's not PG, this price is used "RENT" → "Monthly"; "SALE" → "OneTime"
	private double sizeInSqFt; // Size of the property
	private int bhk; // Applies to Flat, Villa only
	private boolean isPgListing; // true = uses rooms logic (PG); false = treated as full-unit

	private String status; // Active, Deactivated

	private String soldStatus; // Sold, Available --> only in case of the Property for the sale

	@OneToMany(mappedBy = "property", cascade = { CascadeType.PERSIST, CascadeType.MERGE })
	private List<FacilityDetail> facilities = new ArrayList<>();

	@ManyToOne
	@JoinColumn(name = "owner_id")
	private User owner;

	@ManyToOne
	@JoinColumn(name = "location_id")
	private Location location;

	// Keep PG compatibility 🔽
	@OneToMany(mappedBy = "property", cascade = { CascadeType.PERSIST, CascadeType.MERGE })
	private List<PropertyRoomDetail> rooms = new ArrayList<>();

}
