package com.craneservice.app.dto;

import jakarta.validation.constraints.NotBlank;

public record CreateCraneRequest(
        @NotBlank(message = "Model name is required") String modelName,
        @NotBlank(message = "Crane type is required") String type,
        @NotBlank(message = "Capacity is required") String capacity,
        String boomLength,
        String status,
        String description,
        String imageUrl) {
}
