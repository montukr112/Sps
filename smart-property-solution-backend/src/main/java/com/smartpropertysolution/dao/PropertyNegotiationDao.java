package com.smartpropertysolution.dao;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.smartpropertysolution.entity.PropertyNegotiation;
import com.smartpropertysolution.entity.PropertySaleInquiry;

@Repository
public interface PropertyNegotiationDao extends JpaRepository<PropertyNegotiation, Integer> {

	// Find all negotiations for a property
	List<PropertyNegotiation> findByInquiry(PropertySaleInquiry inquiry);

}
