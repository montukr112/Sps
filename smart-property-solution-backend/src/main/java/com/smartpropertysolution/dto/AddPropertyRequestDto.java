package com.smartpropertysolution.dto;

import org.springframework.web.multipart.MultipartFile;

import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.Data;

@Data
public class AddPropertyRequestDto {

	private int id;

	private String name;

	private String description;

	private String address;

	private Integer locationId;

	private MultipartFile image;

	private Integer ownerId;

	// New Fields 🔽
	private String listingType; // "RENT" or "SALE"

	private String propertyType; // "PG", "Flat", "Villa", "Plot", etc.

	private String priceType; // "Monthly" or "OneTime"

	private double price; // If it's not PG, this price is used

	private double sizeInSqFt; // Size of the property

	private int bhk; // Applies to Flat, Villa only

	@JsonProperty("isPgListing")
	private boolean isPgListing; // true = uses rooms logic (PG); false = treated as full-unit

}
