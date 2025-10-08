package com.johnverz.webdev1_g1.dto;

public record AuthResponse(String token, String username, Long expiresAt) {
}
