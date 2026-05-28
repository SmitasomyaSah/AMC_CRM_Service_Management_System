package com.example.amc_crm_system.repository;

import com.example.amc_crm_system.entity.Customer;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CustomerRepository extends JpaRepository<Customer, Long> {
}
