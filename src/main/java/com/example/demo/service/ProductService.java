package com.example.demo.service;

import com.example.demo.database.jpa.repository.ProductRepository;
import com.example.demo.mapper.ProductMapper;
import com.example.demo.model.ProductInfo;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class ProductService {
    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public List<ProductInfo> retrieveAllProducts() {
        List<ProductInfo> productInfos = new ArrayList<>();
        productRepository.findAll().forEach(
                productEntity -> productInfos.add(ProductMapper.mapToProduct(productEntity))
        );

        return productInfos;
    }

    public void createNewProduct(ProductInfo productInfo) {
        productRepository.save(ProductMapper.mapToProductEntity(productInfo));
    }
}
