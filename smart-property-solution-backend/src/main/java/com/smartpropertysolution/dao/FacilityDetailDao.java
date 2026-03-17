package com.smartpropertysolution.dao;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.smartpropertysolution.entity.FacilityDetail;

@Repository
public interface FacilityDetailDao extends JpaRepository<FacilityDetail, Integer> {

}
