package com.example.amc_crm_system.controller;

import com.example.amc_crm_system.entity.Quotation;
import com.example.amc_crm_system.service.QuotationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/quotations")
@CrossOrigin(origins = "http://localhost:5173")
public class QuotationController {

    @Autowired
    private QuotationService quotationService;

    @PostMapping("/{enquiryId}")
    public Quotation create(@PathVariable Long enquiryId,
                            @RequestBody Quotation quotation) {
        return quotationService.createQuotation(enquiryId, quotation);
    }

    @PutMapping("/{id}/status")
    public Quotation updateStatus(@PathVariable Long id,@RequestParam String status){
        return quotationService.updateStatus(id,status);
    }

    @GetMapping
    public List<Quotation> getAllQuotations() {
        return quotationService.getAllQuotations();
    }
}