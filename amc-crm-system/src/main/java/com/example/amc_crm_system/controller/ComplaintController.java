package com.example.amc_crm_system.controller;

import com.example.amc_crm_system.entity.Complaint;
import com.example.amc_crm_system.service.ComplaintService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/complaints")
@CrossOrigin(origins = "http://localhost:5173")
public class ComplaintController {

    @Autowired
    private ComplaintService complaintService;

    @PostMapping("/{machineId}")
    public Complaint create(@PathVariable Long machineId,@RequestParam String description){
        return complaintService.createComplaint(machineId, description);
    }

    @PutMapping("/{complaintId}/assign/{technicianId}")
    public Complaint assign(@PathVariable Long complaintId,@PathVariable Long technicianId){
        return complaintService.assignTechinician(complaintId, technicianId);
    }

    @PutMapping("/{complaintId}/resolve")
    public Complaint resolve(@PathVariable Long complaintId){
        return complaintService.resolveComplaint(complaintId);
    }

    @GetMapping()
    public List<Complaint> getAll(){
        return complaintService.getAllComplaints();
    }
}
