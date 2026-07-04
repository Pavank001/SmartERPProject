package com.smarterp.backend.entities;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "companies")
@Data
public class Company {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name; // [cite: 104]
    private String gstNumber; // [cite: 105]
    private String financialYear; // [cite: 106]
    private String address; // [cite: 107]
    private String state; // [cite: 108]
    
    // Relationship: Link company to a user (owner)
    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;
}