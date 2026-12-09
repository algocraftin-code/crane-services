package com.craneservice.app.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record CreateQuoteRequest(
        @NotBlank(message = "Customer name is required") String customerName,
        @NotBlank(message = "Mobile number is required") String mobileNumber,
        @Email(message = "Invalid email format") String email,
        String serviceRequired,
        String craneType,
        @NotBlank(message = "Project location is required") String projectLocation,
        String requiredDate,
        String rentalDuration,
        String projectDescription) {
}
