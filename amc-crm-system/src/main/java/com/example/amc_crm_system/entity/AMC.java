package com.example.amc_crm_system.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;

@Entity
@Setter
@Getter
@NoArgsConstructor
@AllArgsConstructor
public class AMC {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private LocalDate startDate;
    private LocalDate endDate;
    private Integer serviceFrequency;
    private LocalDate nextServiceDate;

    @Enumerated(EnumType.STRING)
    private AMCStatus status;

    @ManyToOne
    @JoinColumn(name = "machine_id")
    private Machine machine;
}
