package com.smarterp.backend.entities;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;

@Entity
@Table(name = "vouchers")
@Data
public class Voucher {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String type; // SALES, PURCHASE, PAYMENT, RECEIPT
    private LocalDate date;
    private Double amount;

    @ManyToOne
    private Ledger partyLedger;

    @ManyToOne
    private Company company;
}