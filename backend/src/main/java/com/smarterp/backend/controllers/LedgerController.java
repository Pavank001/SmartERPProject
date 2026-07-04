package com.smarterp.backend.controllers;

import com.smarterp.backend.entities.Ledger;
import com.smarterp.backend.services.LedgerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/ledgers")
@CrossOrigin(origins = "*") // Allows React to connect
public class LedgerController {

    @Autowired
    private LedgerService ledgerService;

    @PostMapping
    public Ledger addLedger(@RequestBody Ledger ledger) {
        return ledgerService.createLedger(ledger);
    }

    @GetMapping
    public List<Ledger> getLedgers() {
        return ledgerService.getAllLedgers();
    }
}