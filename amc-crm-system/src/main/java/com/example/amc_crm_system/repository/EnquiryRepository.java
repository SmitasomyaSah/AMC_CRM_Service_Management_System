package com.example.amc_crm_system.repository;

import com.example.amc_crm_system.entity.Enquiry;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EnquiryRepository extends JpaRepository<Enquiry, Long> {
}