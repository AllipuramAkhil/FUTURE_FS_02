package com.akhil.interviewplatform.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.akhil.interviewplatform.entity.Customer;
import com.akhil.interviewplatform.repository.CustomerRepository;

@Service
public class CustomerService {

    @Autowired
    private CustomerRepository customerRepository;

    public Customer saveCustomer(Customer customer) {

        return customerRepository.save(customer);
    }

    public List<Customer> getAllCustomers() {

        return customerRepository.findAll();
    }

    public void deleteCustomer(Long id) {

        customerRepository.deleteById(id);
    }

    public Customer updateCustomer(
            Long id,
            Customer updatedCustomer) {

        Customer customer =
                customerRepository.findById(id).orElse(null);

        customer.setName(updatedCustomer.getName());
        customer.setEmail(updatedCustomer.getEmail());
        customer.setPhone(updatedCustomer.getPhone());
        customer.setCompany(updatedCustomer.getCompany());

        return customerRepository.save(customer);
    }
}