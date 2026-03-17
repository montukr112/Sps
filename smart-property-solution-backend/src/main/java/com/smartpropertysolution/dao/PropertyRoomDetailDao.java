package com.smartpropertysolution.dao;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.smartpropertysolution.entity.PropertyRoomDetail;

@Repository
public interface PropertyRoomDetailDao extends JpaRepository<PropertyRoomDetail, Integer> {

}
