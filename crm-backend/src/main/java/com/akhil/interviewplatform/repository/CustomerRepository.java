package com.akhil.interviewplatform.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.akhil.interviewplatform.entity.Customer;

public interface CustomerRepository
        extends JpaRepository<Customer, Long> {

}