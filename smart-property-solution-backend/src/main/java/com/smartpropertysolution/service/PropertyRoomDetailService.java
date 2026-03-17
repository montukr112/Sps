package com.realestatemanagement.service;

import com.realestatemanagement.entity.PropertyRoomDetail;

public interface PropertyRoomDetailService {

	PropertyRoomDetail addRoom(PropertyRoomDetail roomDetail);

	PropertyRoomDetail getRoomById(int roomId);

}
