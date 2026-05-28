package com.example.amc_crm_system.service;

import com.example.amc_crm_system.entity.Customer;
import com.example.amc_crm_system.entity.Enquiry;
import com.example.amc_crm_system.entity.Quotation;
import com.example.amc_crm_system.entity.QuotationStatus;
import com.example.amc_crm_system.repository.CustomerRepository;
import com.example.amc_crm_system.repository.QuotationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CustomerService {

    @Autowired
    private CustomerRepository customerRepository;

    @Autowired
    private QuotationRepository quotationRepository;

    public Customer convertFromQuotation(Long quotationId){
        Quotation quotation = quotationRepository.findById(quotationId).orElseThrow(()->new RuntimeException("Quotation not Found"));
        if(quotation.getStatus() != QuotationStatus.ACCEPTED ){
            throw new RuntimeException("Quotation is not Accepted");
        }
        Enquiry enquiry = quotation.getEnquiry();
        Customer customer = new Customer();
        customer.setName(enquiry.getCustomerName());
        customer.setContact(enquiry.getContact());
        return customerRepository.save(customer);
    }

    public List<Customer> getAllCustomers(){
        return customerRepository.findAll();
    }
}
