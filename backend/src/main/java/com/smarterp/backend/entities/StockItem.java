package com.smarterp.backend.entities;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "stock_items")
@Data
public class StockItem {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String sku;
    private String hsnCode;
    private Double purchasePrice;
    private Double sellingPrice;
    private Double quantity;
    private String unit;

    @ManyToOne
    @JoinColumn(name = "company_id")
    private Company company;
}