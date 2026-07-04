package com.smarterp.backend.repositories;

import com.smarterp.backend.entities.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    boolean existsByEmail(String email);
    
    // Finds a user matching either their name or email during flexible login
    Optional<User> findByNameOrEmail(String name, String email);
}