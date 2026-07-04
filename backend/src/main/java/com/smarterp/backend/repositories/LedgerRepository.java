package com.smarterp.backend.repositories;

import com.smarterp.backend.entities.Ledger;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface LedgerRepository extends JpaRepository<Ledger, Long> {
    // Custom query methods can be added here
}