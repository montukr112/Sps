package com.smartpropertysolution.dto;

import java.util.ArrayList;
import java.util.List;

import com.smartpropertysolution.entity.PropertySaleInquiry;

import lombok.Data;

@Data
public class PropertySaleInquiryResponse extends CommonApiResponse {

	private List<PropertySaleInquiry> inquiries = new ArrayList<>();
	
}
