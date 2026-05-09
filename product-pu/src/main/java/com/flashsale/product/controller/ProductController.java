package com.flashsale.product.controller;

import com.flashsale.common.dto.ApiResponse;
import com.flashsale.common.dto.ProductDTO;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.Set;

@RestController
@RequestMapping("/api/products")
@CrossOrigin("*")
public class ProductController {

    @Autowired
    private StringRedisTemplate redisTemplate;

    @Autowired
    private ObjectMapper objectMapper;

    @GetMapping
    public ApiResponse<List<ProductDTO>> getAllProducts() {
        // Use a Set to store product IDs instead of KEYS command
        Set<String> productIds = redisTemplate.opsForSet().members("products:all");
        List<ProductDTO> products = new ArrayList<>();
        if (productIds != null) {
            productIds.forEach(id -> {
                String json = redisTemplate.opsForValue().get("product:" + id);
                if (json != null) {
                    try {
                        products.add(objectMapper.readValue(json, ProductDTO.class));
                    } catch (Exception e) {
                        e.printStackTrace();
                    }
                }
            });
        }
        return ApiResponse.success(products);
    }

    @GetMapping("/{id}")
    public ApiResponse<ProductDTO> getProductById(@PathVariable String id) {
        String json = redisTemplate.opsForValue().get("product:" + id);
        if (json == null) {
            return ApiResponse.error(404, "Product not found");
        }
        try {
            return ApiResponse.success(objectMapper.readValue(json, ProductDTO.class));
        } catch (Exception e) {
            return ApiResponse.error(500, "Internal Server Error");
        }
    }
}
