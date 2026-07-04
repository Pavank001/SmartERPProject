package com.smarterp.backend.repositories;

import com.smarterp.backend.entities.Company;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CompanyRepository extends JpaRepository<Company, Long> {
    List<Company> findByUserId(Long userId); // Fetches only companies owned by the user
}