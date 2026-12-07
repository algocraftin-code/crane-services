package com.craneservice.app.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "quote_requests")
@Data @NoArgsConstructor @AllArgsConstructor
public class QuoteRequest {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @NotBlank private String customerName;
    @NotBlank private String mobileNumber;
    private String email;
    private String serviceRequired;
    private String craneType;
    @NotBlank private String projectLocation;
    private String requiredDate;
    private String rentalDuration;
    @Column(length = 2000)
    private String projectDescription;
    private String status = "NEW";
    private LocalDateTime createdAt = LocalDateTime.now();
}
