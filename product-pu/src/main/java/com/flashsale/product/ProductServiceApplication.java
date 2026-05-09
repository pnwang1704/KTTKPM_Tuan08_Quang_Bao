package com.flashsale.product;

import com.flashsale.common.dto.ProductDTO;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.data.redis.core.StringRedisTemplate;

import java.util.Arrays;
import java.util.List;

@SpringBootApplication
public class ProductServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(ProductServiceApplication.class, args);
    }

    @Bean
    CommandLineRunner loadData(StringRedisTemplate redisTemplate, ObjectMapper objectMapper) {
        return args -> {
            List<ProductDTO> products = Arrays.asList(
                ProductDTO.builder().id("1").name("iPhone 15 Pro Max").price(1200).description("Flash sale deal!").imageUrl("https://placehold.co/400x400?text=iPhone+15").build(),
                ProductDTO.builder().id("2").name("MacBook M3 Air").price(1500).description("High performance laptop").imageUrl("https://placehold.co/400x400?text=MacBook+M3").build(),
                ProductDTO.builder().id("3").name("AirPods Pro 2").price(250).description("Active noise cancellation").imageUrl("https://placehold.co/400x400?text=AirPods+Pro").build()
            );

            products.forEach(p -> {
                try {
                    String json = objectMapper.writeValueAsString(p);
                    redisTemplate.opsForValue().set("product:" + p.getId(), json);
                    // Maintain a Set of product IDs for efficient listing
                    redisTemplate.opsForSet().add("products:all", p.getId());
                    // Preload stock
                    redisTemplate.opsForValue().setIfAbsent("stock:" + p.getId(), "50");
                    System.out.println("Seeded product: " + p.getName());
                } catch (Exception e) {
                    e.printStackTrace();
                }
            });
        };
    }
}
