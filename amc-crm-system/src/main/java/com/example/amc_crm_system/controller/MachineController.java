package com.example.amc_crm_system.controller;

import com.example.amc_crm_system.entity.Machine;
import com.example.amc_crm_system.service.MachineService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/machines")
@CrossOrigin(origins = "http://localhost:5173")
public class MachineController {

    @Autowired
    private MachineService machineService;

    @PostMapping("/{customerId}")
    public Machine createMachine(@PathVariable Long customerId,@RequestBody Machine machine){
        return machineService.createMachine(customerId,machine);
    }

    @GetMapping
    public List<Machine> getAllMachines(){
        return machineService.getAllMachines();
    }
}
