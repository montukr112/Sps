package com.smartpropertysolution.dao;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.smartpropertysolution.entity.PgTransaction;

@Repository
public interface PgTransactionDao extends JpaRepository<PgTransaction, Integer> {

	PgTransaction findByTypeAndOrderId(String value, String razorpayOrderId);

}
