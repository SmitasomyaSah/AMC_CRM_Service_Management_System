package com.example.amc_crm_system.service;
import com.example.amc_crm_system.entity.Enquiry;
import com.example.amc_crm_system.entity.EnquiryStatus;
import com.example.amc_crm_system.repository.EnquiryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class EnquiryService {

    @Autowired
    private EnquiryRepository enquiryRepository;

    public Enquiry createEnquiry(Enquiry enquiry){
        enquiry.setStatus(enquiry.getStatus() == null ? EnquiryStatus.NEW : enquiry.getStatus());
        enquiry.setCreatedAt(LocalDateTime.now());
        return enquiryRepository.save(enquiry);
    }

    public List<Enquiry> getAllEnquiries(){
        return enquiryRepository.findAll();
    }
}
