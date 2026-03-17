package com.smartpropertysolution.dao;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.smartpropertysolution.entity.Property;
import com.smartpropertysolution.entity.PropertySaleInquiry;
import com.smartpropertysolution.entity.User;

@Repository
public interface PropertySaleInquiryDao extends JpaRepository<PropertySaleInquiry, Integer> {

	List<PropertySaleInquiry> findByPropertyOrderByIdDesc(Property propertyy);

	List<PropertySaleInquiry> findByCustomerOrderByIdDesc(User customer);
	
	List<PropertySaleInquiry> findByCustomerAndStatusOrderByIdDesc(User customer, String status);


	@Query("SELECT i FROM PropertySaleInquiry i WHERE i.property.owner =:owner order by i.id desc")
	List<PropertySaleInquiry> findByOwnerOrderByIdDesc(@Param("owner") User owner);

	List<PropertySaleInquiry> findAllByOrderByIdDesc();

	@Query("SELECT i FROM PropertySaleInquiry i WHERE i.property.owner =:owner and i.status=:status order by i.id desc")
	List<PropertySaleInquiry> findByOwnerAndStatusOrderByIdDesc(@Param("owner") User owner,@Param("status") String status);

	List<PropertySaleInquiry> findByStatusOrderByIdDesc(String status);

}
