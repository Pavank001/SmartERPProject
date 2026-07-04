package com.smarterp.backend.repositories;

import com.smarterp.backend.entities.Voucher;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface VoucherRepository extends JpaRepository<Voucher, Long> {
    
    @Query("SELECT v FROM Voucher v WHERE v.type = 'SALES' AND v.company.id = :companyId")
    List<Voucher> findSalesByCompany(@Param("companyId") Long companyId);

    @Query("SELECT SUM(v.amount) FROM Voucher v WHERE v.company.id = :companyId")
    Double findTotalTransactions(@Param("companyId") Long companyId);
}