package com.smarterp.backend.services;

import com.smarterp.backend.entities.Ledger;
import com.smarterp.backend.repositories.LedgerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class LedgerService {

    @Autowired
    private LedgerRepository ledgerRepository;

    public Ledger createLedger(Ledger ledger) {
        return ledgerRepository.save(ledger);
    }

    public List<Ledger> getAllLedgers() {
        return ledgerRepository.findAll();
    }
}