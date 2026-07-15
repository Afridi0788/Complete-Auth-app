package com.substring.auth.auth_app_backend.dtos;

import org.springframework.http.HttpStatus;

// No Lombok needed! Java handles the constructor and getters automatically.
public record ErrorResponse(
        String message,
        HttpStatus status,
        int statusCode
) {
}