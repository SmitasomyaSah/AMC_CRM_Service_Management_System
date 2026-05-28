package com.example.amc_crm_system.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Quotation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Double amount;
    private String description;

    @Enumerated(EnumType.STRING)
    private QuotationStatus status;

    private LocalDateTime createdAt;

    @ManyToOne
    @JoinColumn(name = "enquiry_id")
    private Enquiry enquiry;
}
