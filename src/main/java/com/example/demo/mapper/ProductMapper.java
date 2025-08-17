package com.example.demo.mapper;

import com.example.demo.database.jpa.entity.Product;
import com.example.demo.model.ProductInfo;
import org.springframework.stereotype.Component;

@Component
public class ProductMapper {
    public static ProductInfo mapToProduct(Product product) {
        ProductInfo productInfo = new ProductInfo();
        productInfo.setId(product.getId());
        productInfo.setName(product.getName());

        return productInfo;
    }

    public static Product mapToProductEntity(ProductInfo productInfo) {
        Product product = new Product();
        product.setId(productInfo.getId());
        product.setName(productInfo.getName());

        return product;
    }
}
