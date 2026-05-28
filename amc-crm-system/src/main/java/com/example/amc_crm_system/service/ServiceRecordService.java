package com.example.amc_crm_system.service;

import com.example.amc_crm_system.entity.*;
import com.example.amc_crm_system.repository.AMCRepository;
import com.example.amc_crm_system.repository.ServiceRecordRepository;
import com.example.amc_crm_system.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class ServiceRecordService {

    @Autowired
    private ServiceRecordRepository serviceRecordRepository;

    @Autowired
    private AMCRepository amcRepository;

    @Autowired
    private UserRepository userRepository;

    public ServiceRecord createService(Long amcId,Long technicianId,ServiceRecord serviceRecord){
        AMC amc = amcRepository.findById(amcId).orElseThrow(()->new RuntimeException("AMC not found"));
        User technician = userRepository.findById(technicianId).orElseThrow(()->new RuntimeException("Technician not found"));

        if(technician.getRole() != Role.TECHNICIAN){
            throw new RuntimeException("User is not a Technician");
        }
        serviceRecord.setAmc(amc);
        serviceRecord.setTechnician(technician);
        serviceRecord.setStatus(ServiceStatus.PENDING);
        return serviceRecordRepository.save(serviceRecord);
    }

    public ServiceRecord completeService(Long serviceId){
        ServiceRecord serviceRecord = serviceRecordRepository.findById(serviceId).orElseThrow(()->new RuntimeException("Service not found"));
        serviceRecord.setStatus(ServiceStatus.COMPLETED);

        AMC amc = serviceRecord.getAmc();
        if(amc.getNextServiceDate()!=null && amc.getServiceFrequency()!=null){
            amc.setNextServiceDate(amc.getNextServiceDate().plusMonths(amc.getServiceFrequency()));
        }
        amcRepository.save(amc);
        return serviceRecordRepository.save(serviceRecord);
    }

    public List<AMC> getUpcomingServices(){
        return amcRepository.findAll().stream()
                .filter(amc->amc.getNextServiceDate()!=null &&
                        !amc.getNextServiceDate().isAfter(LocalDate.now().plusDays(7)))
                .toList();
    }

    public List<ServiceRecord> getAllServiceRecord(){
        return serviceRecordRepository.findAll();
    }
}
