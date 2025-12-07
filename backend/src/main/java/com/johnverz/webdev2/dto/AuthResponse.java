package com.johnverz.webdev2.dto;

public record AuthResponse(String token, String username, Long expiresAt) {
}
