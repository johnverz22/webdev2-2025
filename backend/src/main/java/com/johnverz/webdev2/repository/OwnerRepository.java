package com.johnverz.webdev2.repository;

import com.johnverz.webdev2.model.Owner;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OwnerRepository extends JpaRepository<Owner, Integer> {
}
