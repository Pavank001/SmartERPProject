package com.smarterp.backend.services;

import com.smarterp.backend.entities.*;
import com.smarterp.backend.repositories.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class TransactionService {

    @Autowired
    private VoucherRepository voucherRepository;
    
    @Autowired
    private StockItemRepository stockItemRepository;

    @Transactional
    public Voucher processVoucher(Voucher voucher, Long itemId, Double qty) {
        if ("SALES".equals(voucher.getType())) {
            StockItem item = stockItemRepository.findById(itemId)
                .orElseThrow(() -> new RuntimeException("Item not found"));
            
            // Check if sufficient stock exists
            if (item.getQuantity() < qty) {
                throw new RuntimeException("Insufficient stock!");
            }
            
            item.setQuantity(item.getQuantity() - qty);
            stockItemRepository.save(item);
        }
        return voucherRepository.save(voucher);
    }
}