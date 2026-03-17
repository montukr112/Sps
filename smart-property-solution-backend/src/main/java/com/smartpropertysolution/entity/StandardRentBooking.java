package com.smartpropertysolution.entity;

import java.math.BigDecimal;
import java.util.List;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import lombok.Data;

@Data
@Entity
public class StandardRentBooking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String bookingId;
    
    private String bookingTime;

    @ManyToOne(cascade = CascadeType.ALL)
    @JoinColumn(name = "property_id")
    private Property property; // Full property (isPgListing = false) with listing type RENT

    @ManyToOne(cascade = CascadeType.ALL)
    @JoinColumn(name = "guest_id")
    private User guest;

    private BigDecimal monthlyRent; // copied from Property.price at booking time

    private String startDate; // epoch time (booking start)
    private String endDate;   // epoch time (booking end)

    private Integer totalStayMonth; // calculated between start and end

    private String status; // PENDING, APPROVED, CANCELLED, COMPLETED

    @OneToMany(mappedBy = "booking", cascade = CascadeType.ALL)
    private List<StandardRentPayment> payments;
}

