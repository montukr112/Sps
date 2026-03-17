package com.realestatemanagement.dao;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.realestatemanagement.entity.PropertyNegotiation;
import com.realestatemanagement.entity.PropertySaleInquiry;

@Repository
public interface PropertyNegotiationDao extends JpaRepository<PropertyNegotiation, Integer> {

	// Find all negotiations for a property
	List<PropertyNegotiation> findByInquiry(PropertySaleInquiry inquiry);

}
