package com.smartpropertysolution.service;

import com.smartpropertysolution.entity.PropertyRoomDetail;

public interface PropertyRoomDetailService {

	PropertyRoomDetail addRoom(PropertyRoomDetail roomDetail);

	PropertyRoomDetail getRoomById(int roomId);

}
