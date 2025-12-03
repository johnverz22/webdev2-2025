package com.johnverz.webdev1_g1.dto;

public record CarOwnerResponse(
        int id,
        String make,
        String model,
        Integer ownerId,
        String ownerName
        ) {
}
