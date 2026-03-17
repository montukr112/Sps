package com.smartpropertysolution.dao;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.smartpropertysolution.entity.Location;
import com.smartpropertysolution.entity.Property;
import com.smartpropertysolution.entity.User;

@Repository
public interface PropertyDao extends JpaRepository<Property, Integer> {

	List<Property> findByOwner(User owner);

	List<Property> findByStatus(String status);

	List<Property> findByOwnerAndStatus(User owner, String status);

	List<Property> findByLocationAndStatus(Location location, String status);

	List<Property> findByStatusAndNameContainingIgnoreCase(String status, String name);

}
