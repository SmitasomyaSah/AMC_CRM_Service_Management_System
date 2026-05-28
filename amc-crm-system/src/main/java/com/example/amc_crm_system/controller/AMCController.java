package com.example.amc_crm_system.controller;

import com.example.amc_crm_system.entity.AMC;
import com.example.amc_crm_system.repository.AMCRepository;
import com.example.amc_crm_system.service.AMCService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/amc")
@CrossOrigin(origins = "http://localhost:5173")
public class AMCController {

    @Autowired
    private AMCService amcService;

    @PostMapping("/{machineId}")
    public AMC createAMC(@PathVariable Long machineId, @RequestBody AMC amc){
        return amcService.createAMC(machineId, amc);
    }

    @GetMapping
    public List<AMC> getAllAMC(){
        return amcService.getAllAMC();
    }
}
