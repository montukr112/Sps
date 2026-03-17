package com.realestatemanagement.dto;

import java.util.ArrayList;
import java.util.List;

import com.realestatemanagement.entity.Location;

import lombok.Data;

@Data
public class LocationResponseDto extends CommonApiResponse {

	private List<Location> locations = new ArrayList<>();
	
}
