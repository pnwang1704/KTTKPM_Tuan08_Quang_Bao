package com.flashsale.inventory.controller;

import com.flashsale.common.dto.ApiResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/stock")
@CrossOrigin("*")
public class InventoryController {

    @Autowired
    private StringRedisTemplate redisTemplate;

    @GetMapping("/{productId}")
    public ApiResponse<Integer> getStock(@PathVariable String productId) {
        String stockStr = redisTemplate.opsForValue().get("stock:" + productId);
        int stock = (stockStr != null) ? Integer.parseInt(stockStr) : 0;
        return ApiResponse.success(stock);
    }

    @PostMapping("/decrease")
    public ApiResponse<Boolean> decreaseStock(@RequestParam String productId, @RequestParam int quantity) {
        String key = "stock:" + productId;
        
        // LUA Script: Check and Decrease Atomically
        String script = 
            "local stock = redis.call('get', KEYS[1]) " +
            "if not stock or tonumber(stock) < tonumber(ARGV[1]) then " +
            "   return -1 " +
            "else " +
            "   return redis.call('decrby', KEYS[1], ARGV[1]) " +
            "end";

        Long result = redisTemplate.execute((RedisCallback<Long>) connection -> 
            connection.scriptingCommands().eval(
                script.getBytes(), 
                ReturnType.INTEGER, 
                1, 
                key.getBytes(), 
                String.valueOf(quantity).getBytes()
            )
        );

        if (result != null && result == -1) {
            return ApiResponse.error(400, "Sold out or insufficient stock");
        }
        
        return ApiResponse.success(true);
    }
}
