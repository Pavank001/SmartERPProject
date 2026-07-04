package com.smarterp.backend.services;

import com.smarterp.backend.entities.Voucher;
import com.smarterp.backend.repositories.VoucherRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;


@Service
public class ReportService {

    @Autowired
    private VoucherRepository voucherRepository;

    public Double calculateTotalRevenue(Long companyId) {
        List<Voucher> sales = voucherRepository.findSalesByCompany(companyId);
        return sales.stream()
                .mapToDouble(Voucher::getAmount)
                .sum();
    }

    public Double getBalanceSheetTotal(Long companyId) {
        // Updated name to match the repository method we will define
        Double total = voucherRepository.findTotalTransactions(companyId);
        return total != null ? total : 0.0;
    }
}