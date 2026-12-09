package com.craneservice.app.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import lombok.*;

@Entity
@Table(name = "cranes")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Crane {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Model name is required")
    private String modelName;

    @NotBlank(message = "Crane type is required")
    private String type;

    @NotBlank(message = "Capacity is required")
    private String capacity;

    private String boomLength;
    private String status = "AVAILABLE";

    @Column(length = 1000)
    private String description;

    @Column(columnDefinition = "TEXT")
    private String imageUrl;
}
