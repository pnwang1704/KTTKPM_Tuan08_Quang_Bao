package com.flashsale.auth.controller;

import com.flashsale.common.dto.ApiResponse;
import com.flashsale.common.dto.AuthRequest;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin("*")
public class AuthController {

    @Autowired
    private StringRedisTemplate redisTemplate;

    @Autowired
    private BCryptPasswordEncoder passwordEncoder;

    @Autowired
    private ObjectMapper objectMapper;

    @PostMapping("/register")
    public ApiResponse<String> register(@RequestBody AuthRequest request) {
        String key = "user:" + request.getUsername();
        if (redisTemplate.hasKey(key)) {
            return ApiResponse.error(400, "Guild name already exists!");
        }

        request.setPassword(passwordEncoder.encode(request.getPassword()));
        // Generate a random ID for user
        String userId = "u" + UUID.randomUUID().toString().substring(0, 8);
        
        try {
            Map<String, String> userData = Map.of(
                "id", userId,
                "username", request.getUsername(),
                "password", request.getPassword(),
                "fullName", request.getFullName() != null ? request.getFullName() : request.getUsername()
            );
            String json = objectMapper.writeValueAsString(userData);
            redisTemplate.opsForValue().set(key, json);
            return ApiResponse.success("Welcome to the guild, " + request.getUsername());
        } catch (Exception e) {
            return ApiResponse.error(500, "Archive error: " + e.getMessage());
        }
    }

    @PostMapping("/login")
    public ApiResponse<Map<String, String>> login(@RequestBody AuthRequest request) {
        String key = "user:" + request.getUsername();
        String json = redisTemplate.opsForValue().get(key);
        
        if (json == null) {
            return ApiResponse.error(401, "Member not found in ledger");
        }

        try {
            Map<String, String> userData = objectMapper.readValue(json, Map.class);
            if (passwordEncoder.matches(request.getPassword(), userData.get("password"))) {
                return ApiResponse.success(Map.of(
                    "id", userData.get("id"),
                    "username", userData.get("username"),
                    "fullName", userData.get("fullName")
                ));
            } else {
                return ApiResponse.error(401, "Invalid secret key");
            }
        } catch (Exception e) {
            return ApiResponse.error(500, "Ledger read error");
        }
    }
}
