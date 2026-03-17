package com.smartpropertysolution.dto;

import java.math.BigDecimal;

import lombok.Data;

@Data
public class CreateNegotiationRequest {

	private int propertyId;
	
	private int inquiryId;

	private int customerId;

	private BigDecimal offeredAmount;

	private String customerMessage;

}
