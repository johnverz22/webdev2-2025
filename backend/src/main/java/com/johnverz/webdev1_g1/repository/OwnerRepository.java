package com.johnverz.webdev1_g1.repository;

import com.johnverz.webdev1_g1.model.Owner;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OwnerRepository extends JpaRepository<Owner, Integer> {
}
