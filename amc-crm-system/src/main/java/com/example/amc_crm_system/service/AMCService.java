package com.example.amc_crm_system.service;

import com.example.amc_crm_system.entity.AMC;
import com.example.amc_crm_system.entity.AMCStatus;
import com.example.amc_crm_system.entity.Machine;
import com.example.amc_crm_system.repository.AMCRepository;
import com.example.amc_crm_system.repository.MachineRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class AMCService {

    @Autowired
    private AMCRepository amcRepository;

    @Autowired
    private MachineRepository machineRepository;

    public AMC createAMC(Long machineId,AMC amc){
        Machine machine = machineRepository.findById(machineId).orElseThrow(()->new RuntimeException("Machine not found"));
        amc.setStatus(AMCStatus.ACTIVE);
        amc.setMachine(machine);
        if(amc.getStartDate() != null && amc.getServiceFrequency() != null){
            LocalDate nextService = amc.getStartDate().plusMonths(amc.getServiceFrequency());
            amc.setNextServiceDate(nextService);
        }
        return amcRepository.save(amc);
    }

    public List<AMC> getAllAMC(){
        return amcRepository.findAll();
    }

}
