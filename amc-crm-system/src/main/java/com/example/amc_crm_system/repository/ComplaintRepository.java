package com.example.amc_crm_system.repository;

import com.example.amc_crm_system.entity.Complaint;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ComplaintRepository extends JpaRepository<Complaint,Long> {
}
