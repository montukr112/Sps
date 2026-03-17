package com.realestatemanagement.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.realestatemanagement.dao.OwnerDao;
import com.realestatemanagement.entity.Owner;

@Service
public class OwnerServiceImpl implements OwnerService {

	@Autowired
	private OwnerDao ownerDao;

	@Override
	public Owner addOwner(Owner owner) {
		// TODO Auto-generated method stub
		return ownerDao.save(owner);
	}

	@Override
	public Owner updateOwner(Owner owner) {
		// TODO Auto-generated method stub
		return ownerDao.save(owner);
	}

}
