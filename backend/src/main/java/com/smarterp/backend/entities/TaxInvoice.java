package com.smarterp.backend.entities;

import jakarta.persistence.*;
import lombok.Data;


@Entity
@Data
public class TaxInvoice {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private Double subTotal;
    private Double gstPercentage; 
    private Double gstAmount;
    private Double grandTotal;
    
    @OneToOne
    private Voucher voucher; 
}
