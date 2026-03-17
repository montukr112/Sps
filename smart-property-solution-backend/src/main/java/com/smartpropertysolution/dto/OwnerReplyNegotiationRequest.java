package com.realestatemanagement.dto;

import lombok.Data;

@Data
public class OwnerReplyNegotiationRequest {

    private int negotiationId;

    private String status;   // PropertyNegotiationOfferStatus

    private String ownerReplyMessage;
}