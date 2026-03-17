package com.realestatemanagement.dto;

import java.util.ArrayList;
import java.util.List;

import com.realestatemanagement.entity.PropertySaleInquiry;

import lombok.Data;

@Data
public class PropertySaleInquiryResponse extends CommonApiResponse {

	private List<PropertySaleInquiry> inquiries = new ArrayList<>();
	
}
