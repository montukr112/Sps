package com.smartpropertysolution.service;

import com.smartpropertysolution.entity.FacilityDetail;

public interface FacilityDetailService {

	FacilityDetail addDetail(FacilityDetail facilityDetail);

	FacilityDetail getDetailById(int facilityId);

}
