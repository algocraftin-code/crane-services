package com.craneservice.app.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "cranes")
@Data @NoArgsConstructor @AllArgsConstructor
public class Crane {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String modelName;
    private String type;
    private String capacity;
    private String boomLength;
    private String status;
    @Column(length = 1000)
    private String description;
    private String imageUrl;
}
