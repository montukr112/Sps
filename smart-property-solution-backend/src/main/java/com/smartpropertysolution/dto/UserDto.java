package com.realestatemanagement.dto;

import java.math.BigDecimal;

import org.springframework.beans.BeanUtils;

import com.realestatemanagement.entity.Address;
import com.realestatemanagement.entity.Guest;
import com.realestatemanagement.entity.Owner;
import com.realestatemanagement.entity.User;

import lombok.Data;

@Data
public class UserDto {

	private int id;

	private String firstName;

	private String lastName;

	private String emailId;

	private String phoneNo;

	private String role;

	private Address address;

	private String status;

	private BigDecimal walletAmount;

	private Guest guest;

	private Owner owner;

	public static UserDto toUserDtoEntity(User user) {
		UserDto userDto = new UserDto();
		BeanUtils.copyProperties(user, userDto);
		return userDto;
	}

}
