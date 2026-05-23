package com.ecommerce.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrderDto {
    private Long id;
    private LocalDateTime orderDate;
    private String status;
    private String shippingAddress;
    private Double totalPrice;
    private List<OrderItemDto> orderItems;
    private String userEmail;
    private String userFullName;
}
