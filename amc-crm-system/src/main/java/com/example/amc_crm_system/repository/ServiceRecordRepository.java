package com.example.amc_crm_system.repository;

import com.example.amc_crm_system.entity.ServiceRecord;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ServiceRecordRepository extends JpaRepository<ServiceRecord,Long> {
}
