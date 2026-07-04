package com.smarterp.backend.controllers;

import com.smarterp.backend.entities.Voucher;
import com.smarterp.backend.services.TransactionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/transactions")
public class TransactionController {

    @Autowired
    private TransactionService transactionService;

    @PostMapping("/sales")
    public Voucher createSales(@RequestBody Voucher voucher, @RequestParam Long itemId, @RequestParam Double qty) {
        voucher.setType("SALES"); // Ensure correct voucher type [cite: 191]
        return transactionService.processVoucher(voucher, itemId, qty);
    }
}