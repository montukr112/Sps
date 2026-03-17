package com.smartpropertysolution.dto;

import java.util.ArrayList;
import java.util.List;

import com.smartpropertysolution.entity.Property;

import lombok.Data;

@Data
public class PropertyResponse extends CommonApiResponse {

	private List<Property> properties = new ArrayList<>();

}
