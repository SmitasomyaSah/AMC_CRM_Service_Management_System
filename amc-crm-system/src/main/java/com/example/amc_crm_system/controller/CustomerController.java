package com.example.amc_crm_system.controller;

import com.example.amc_crm_system.entity.Customer;
import com.example.amc_crm_system.service.CustomerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/customers")
@CrossOrigin(origins = "http://localhost:5173")
public class CustomerController {

    @Autowired
    private CustomerService customerService;

    @PostMapping("/convert/{quotationId}")
    public Customer convert(@PathVariable Long quotationId){
        return customerService.convertFromQuotation(quotationId);
    }

    @GetMapping
    public List<Customer> getAllCustomers(){
        return customerService.getAllCustomers();
    }
}
