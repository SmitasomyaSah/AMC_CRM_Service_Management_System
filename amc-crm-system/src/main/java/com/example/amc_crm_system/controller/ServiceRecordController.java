package com.example.amc_crm_system.controller;

import com.example.amc_crm_system.entity.AMC;
import com.example.amc_crm_system.entity.ServiceRecord;
import com.example.amc_crm_system.service.ServiceRecordService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/services")
@CrossOrigin(origins = "http://localhost:5173")
public class ServiceRecordController {

    @Autowired
    private ServiceRecordService serviceRecordService;

    @PostMapping("/{amcId}/{technicianId}")
    public ServiceRecord create(@PathVariable Long amcId,@PathVariable Long technicianId,@RequestBody ServiceRecord serviceRecord){
        return serviceRecordService.createService(amcId, technicianId, serviceRecord);
    }

    @PutMapping("/{serviceId}/complete")
    public ServiceRecord complete(@PathVariable Long serviceId){
        return serviceRecordService.completeService(serviceId);
    }

    @GetMapping("/upcoming")
    public List<AMC> upcoming(){
        return serviceRecordService.getUpcomingServices();
    }

    @GetMapping
    public List<ServiceRecord> getAllServiceRecord(){
        return serviceRecordService.getAllServiceRecord();
    }

}
