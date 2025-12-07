package com.johnverz.webdev2.dto;

public record CarOwnerResponse(
        int id,
        String plateNo,
        String make,
        String model,
        Integer ownerId,
        String ownerName,
        String picturePath
        ) {
}
