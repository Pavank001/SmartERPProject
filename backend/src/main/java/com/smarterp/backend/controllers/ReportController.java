package com.smarterp.backend.controllers;

import com.smarterp.backend.services.ReportService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/reports")
public class ReportController {

    @Autowired
    private ReportService reportService;

    @GetMapping("/revenue/{companyId}")
    public Double getRevenue(@PathVariable Long companyId) {
        return reportService.calculateTotalRevenue(companyId); // 
    }
}