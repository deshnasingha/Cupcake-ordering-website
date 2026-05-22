package com.example.be.controller;

import com.example.be.model.Customer;
import com.example.be.repository.CustomerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/customers")
public class CustomerController {

    @Autowired
    private CustomerRepository customerRepository;

    @PostMapping("/add-customer")
    public Customer addCustomer(@RequestBody Customer customer) {
        return customerRepository.save(customer);
    }

    @GetMapping("/get-customers")
    public Iterable<Customer> getCustomers(){
        return customerRepository.findAll();
    }

    @PostMapping("/remove-customers")
    public Iterable<Customer> removeCustomer(@RequestBody Map<String, List<Long>> body){
        List<Long> id = body.get("ids");
        for(Long i : id){
            if (customerRepository.existsById(i)){
                customerRepository.deleteById(i);
            }

        }
        return customerRepository.findAll();
    }
}