package com.ecommerce.service;

import com.ecommerce.dto.ProductDto;
import com.ecommerce.model.Product;
import com.ecommerce.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ProductService {

    @Autowired
    private ProductRepository productRepository;

    public List<Product> getAllProducts(String category, String search, String sortBy) {
        Sort sort = Sort.by(Sort.Direction.DESC, "id"); // default

        if (sortBy != null) {
            switch (sortBy) {
                case "price_asc":
                    sort = Sort.by(Sort.Direction.ASC, "price");
                    break;
                case "price_desc":
                    sort = Sort.by(Sort.Direction.DESC, "price");
                    break;
                case "rating_desc":
                    sort = Sort.by(Sort.Direction.DESC, "rating");
                    break;
            }
        }

        // Clean up empty params
        String categoryParam = (category == null || category.trim().isEmpty() || category.equalsIgnoreCase("all")) ? null : category;
        String searchParam = (search == null || search.trim().isEmpty()) ? null : search;

        return productRepository.searchProducts(categoryParam, searchParam, sort);
    }

    public Product getProductById(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found with id: " + id));
    }

    public List<String> getCategories() {
        return productRepository.findDistinctCategories();
    }

    @Transactional
    public Product createProduct(ProductDto productDto) {
        Product product = Product.builder()
                .title(productDto.getTitle())
                .description(productDto.getDescription())
                .price(productDto.getPrice())
                .category(productDto.getCategory())
                .imageUrl(productDto.getImageUrl())
                .rating(productDto.getRating() != null ? productDto.getRating() : 0.0)
                .stockQuantity(productDto.getStockQuantity())
                .build();

        return productRepository.save(product);
    }

    @Transactional
    public Product updateProduct(Long id, ProductDto productDto) {
        Product product = getProductById(id);
        
        product.setTitle(productDto.getTitle());
        product.setDescription(productDto.getDescription());
        product.setPrice(productDto.getPrice());
        product.setCategory(productDto.getCategory());
        product.setImageUrl(productDto.getImageUrl());
        if (productDto.getRating() != null) {
            product.setRating(productDto.getRating());
        }
        product.setStockQuantity(productDto.getStockQuantity());

        return productRepository.save(product);
    }

    @Transactional
    public void deleteProduct(Long id) {
        Product product = getProductById(id);
        productRepository.delete(product);
    }
}
