package com.example.amc_crm_system.controller;

import com.example.amc_crm_system.entity.Enquiry;
import com.example.amc_crm_system.service.EnquiryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.CrossOrigin;

import java.util.List;

@RestController
@RequestMapping("/enquiries")
@CrossOrigin(origins = "http://localhost:5173")
public class EnquiryController {

    @Autowired
    private EnquiryService enquiryService;

    @PostMapping
    public Enquiry create(@RequestBody Enquiry enquiry) {
        return enquiryService.createEnquiry(enquiry);
    }

    @GetMapping
    public List<Enquiry> getAll() {
        return enquiryService.getAllEnquiries();
    }
}