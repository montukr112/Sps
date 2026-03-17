package com.smartpropertysolution.service;

import java.util.List;

import com.smartpropertysolution.entity.Location;
import com.smartpropertysolution.entity.Property;
import com.smartpropertysolution.entity.User;

public interface PropertyService {

	Property addProperty(Property property);

	Property updateProperty(Property property);

	Property getById(int propertyId);

	List<Property> getByOwnerId(User owner);

	List<Property> getByStatus(String status);

	List<Property> getByLocationAndStatus(Location location, String status);
	
	List<Property> getByOwnerAndStatus(User owner, String status);

	List<Property> getByNameAndStatus(String name, String status);

}
