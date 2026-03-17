package com.realestatemanagement.service;

import com.realestatemanagement.entity.FacilityDetail;

public interface FacilityDetailService {

	FacilityDetail addDetail(FacilityDetail facilityDetail);

	FacilityDetail getDetailById(int facilityId);

}
