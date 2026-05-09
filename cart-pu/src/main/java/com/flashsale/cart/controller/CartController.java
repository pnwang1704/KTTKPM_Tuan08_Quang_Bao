package com.flashsale.cart.controller;

import com.flashsale.common.dto.ApiResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin("*")
public class CartController {

    @Autowired
    private StringRedisTemplate redisTemplate;

    @PostMapping("/add")
    public ApiResponse<String> addToCart(@RequestBody com.flashsale.common.dto.CartRequest request) {
        String userId = request.getUserId();
        String productId = request.getProductId();
        int quantity = request.getQuantity();
        String cartKey = "cart:" + userId;
        // Store in Redis Hash: userId -> {productId: quantity}
        redisTemplate.opsForHash().increment(cartKey, productId, quantity);
        return ApiResponse.success("Added to cart");
    }

    @GetMapping("/{userId}")
    public ApiResponse<Map<Object, Object>> getCart(@PathVariable String userId) {
        String cartKey = "cart:" + userId;
        Map<Object, Object> items = redisTemplate.opsForHash().entries(cartKey);
        return ApiResponse.success(items);
    }

    @DeleteMapping("/{userId}")
    public ApiResponse<String> clearCart(@PathVariable String userId) {
        redisTemplate.delete("cart:" + userId);
        return ApiResponse.success("Cart cleared");
    }
}
