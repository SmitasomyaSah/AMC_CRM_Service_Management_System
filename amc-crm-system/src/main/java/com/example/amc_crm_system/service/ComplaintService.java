package com.example.amc_crm_system.service;

import com.example.amc_crm_system.entity.*;
import com.example.amc_crm_system.repository.ComplaintRepository;
import com.example.amc_crm_system.repository.MachineRepository;
import com.example.amc_crm_system.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class ComplaintService {

    @Autowired
    private ComplaintRepository complaintRepository;

    @Autowired
    private MachineRepository machineRepository;

    @Autowired
    private UserRepository userRepository;

    public Complaint createComplaint(Long machineId,String description){
        Machine machine = machineRepository.findById(machineId).orElseThrow(()->new RuntimeException("Machine not found"));
        Complaint complaint = new Complaint();
        complaint.setMachine(machine);
        complaint.setCustomer(machine.getCustomer());
        complaint.setDescription(description);
        complaint.setComplaintDate(LocalDate.now());
        complaint.setStatus(ComplaintStatus.OPEN);
        return complaintRepository.save(complaint);
    }

    public Complaint assignTechinician(Long complaintId,Long technicianId){
        Complaint complaint = complaintRepository.findById(complaintId).orElseThrow(()->new RuntimeException("Complaint not found"));
        User technician = userRepository.findById(technicianId).orElseThrow(()->new RuntimeException("Technician not found"));

        if(technician.getRole()!= Role.TECHNICIAN){
            throw new RuntimeException("User is not a Technician");
        }
        complaint.setTechnician(technician);
        complaint.setStatus(ComplaintStatus.IN_PROGRESS);
        return complaintRepository.save(complaint);
    }

    public Complaint resolveComplaint(Long complaintId){
        Complaint complaint = complaintRepository.findById(complaintId).orElseThrow(()->new RuntimeException("Complaint not found"));
        complaint.setStatus(ComplaintStatus.RESOLVED);
        return complaintRepository.save(complaint);
    }

    public List<Complaint> getAllComplaints(){
        return complaintRepository.findAll();
    }
}
