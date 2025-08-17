package com.example.demo.database.jpa.repository;

import com.example.demo.database.jpa.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository extends JpaRepository<Product, String> {}
