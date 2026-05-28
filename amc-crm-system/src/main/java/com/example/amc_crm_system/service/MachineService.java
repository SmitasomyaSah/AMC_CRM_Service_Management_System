package com.example.amc_crm_system.service;

import com.example.amc_crm_system.entity.Customer;
import com.example.amc_crm_system.entity.Machine;
import com.example.amc_crm_system.repository.CustomerRepository;
import com.example.amc_crm_system.repository.MachineRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MachineService {

    @Autowired
    private MachineRepository machineRepository;

    @Autowired
    private CustomerRepository customerRepository;

    public Machine createMachine(Long customerId,Machine machine){
        Customer customer = customerRepository.findById(customerId).orElseThrow(()->new RuntimeException("Customer not found"));
        machine.setCustomer(customer);
        return machineRepository.save(machine);
    }

    public List<Machine> getAllMachines(){
        return machineRepository.findAll();
    }
}
