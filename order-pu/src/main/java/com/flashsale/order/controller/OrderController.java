package com.flashsale.order.controller;

import com.flashsale.common.dto.ApiResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/checkout")
@CrossOrigin("*")
public class OrderController {

    @Autowired
    private StringRedisTemplate redisTemplate;

    @Value("${cart.service.url:http://localhost:8082}")
    private String cartServiceUrl;

    @Value("${inventory.service.url:http://localhost:8084}")
    private String inventoryServiceUrl;

    private final RestTemplate restTemplate = new RestTemplate();

    @PostMapping
    public ApiResponse<String> checkout(@RequestBody com.flashsale.common.dto.CheckoutRequest request) {
        String userId = request.getUserId();
        // 1. Get Cart Items
        String cartUrl = cartServiceUrl + "/api/cart/" + userId;
        ApiResponse<Map<String, String>> cartResponse = restTemplate.getForObject(cartUrl, ApiResponse.class);
        
        if (cartResponse == null || cartResponse.getData() == null || cartResponse.getData().isEmpty()) {
            return ApiResponse.error(400, "Cart is empty");
        }

        Map<String, String> items = cartResponse.getData();

        // 2. Decrease Stock for each item
        for (Map.Entry<String, String> entry : items.entrySet()) {
            String productId = entry.getKey();
            int qty = Integer.parseInt(String.valueOf(entry.getValue()));

            com.flashsale.common.dto.InventoryRequest invReq = new com.flashsale.common.dto.InventoryRequest(productId, qty);
            String decreaseUrl = inventoryServiceUrl + "/api/stock/decrease";
            ApiResponse<Boolean> invResponse = restTemplate.postForObject(decreaseUrl, invReq, ApiResponse.class);

            if (invResponse == null || invResponse.getStatus() != 200) {
                return ApiResponse.error(400, "Failed to decrease stock for product: " + productId);
            }
        }

        // 3. Create Order in Redis
        String orderId = UUID.randomUUID().toString();
        redisTemplate.opsForHash().put("order:" + orderId, "userId", userId);
        redisTemplate.opsForHash().put("order:" + orderId, "status", "SUCCESS");

        // 4. Clear Cart
        restTemplate.delete(cartUrl);

        return ApiResponse.success("Order created successfully: " + orderId);
    }
}
