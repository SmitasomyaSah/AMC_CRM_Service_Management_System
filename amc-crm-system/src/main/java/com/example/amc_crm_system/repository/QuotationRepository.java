package com.example.amc_crm_system.repository;

import com.example.amc_crm_system.entity.Quotation;
import org.springframework.data.jpa.repository.JpaRepository;

public interface QuotationRepository extends JpaRepository<Quotation, Long> {
}