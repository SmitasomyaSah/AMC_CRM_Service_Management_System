package com.example.amc_crm_system.service;

import com.example.amc_crm_system.entity.Enquiry;
import com.example.amc_crm_system.entity.Quotation;
import com.example.amc_crm_system.entity.QuotationStatus;
import com.example.amc_crm_system.repository.EnquiryRepository;
import com.example.amc_crm_system.repository.QuotationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class QuotationService {

    @Autowired
    private QuotationRepository quotationRepository;

    @Autowired
    private EnquiryRepository enquiryRepository;

    @Autowired
    private CustomerService customerService;

    public Quotation createQuotation(Long enquiryId ,Quotation quotation){
        Enquiry enquiry = enquiryRepository.findById(enquiryId).orElseThrow(()->new RuntimeException("Enquiry not found"));
        quotation.setEnquiry(enquiry);
        quotation.setCreatedAt(LocalDateTime.now());
        return quotationRepository.save(quotation);
    }

    public Quotation updateStatus(Long id,String status){
        Quotation quotation = quotationRepository.findById(id).orElseThrow(()->new RuntimeException("Quotation not found"));
        quotation.setStatus(QuotationStatus.valueOf(status));
        if(status.equals("ACCEPTED")){
            customerService.convertFromQuotation(id);
        }
        return quotationRepository.save(quotation);
    }

    public List<Quotation> getAllQuotations() {
        return quotationRepository.findAll();
    }
}
