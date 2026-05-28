package com.example.amc_crm_system.service;

import com.example.amc_crm_system.entity.Role;
import com.example.amc_crm_system.entity.User;
import com.example.amc_crm_system.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    public String login(String email,String password){
        Optional<User> user =userRepository.findByEmail(email);
        if(user.isPresent() && user.get().getPassword().equals(password)){
            return "Login Successful";
        }else {
            return "Invalid Credentials";
        }
    }
    public List<User> getAllTechnicians(){
        return userRepository.findByRole(Role.TECHNICIAN);
    }
}