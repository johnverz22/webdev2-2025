package com.johnverz.webdev2.repository;

import com.johnverz.webdev2.model.Owner;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.time.LocalDateTime;

public interface OwnerRepository extends JpaRepository<Owner, Integer> {
    long countByCreatedAtAfter(LocalDateTime date);
}
