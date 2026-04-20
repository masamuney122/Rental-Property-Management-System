package com.example.Rental.repository;

import com.example.Rental.entity.Property;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PropertyRepository extends JpaRepository<Property, Long> {
    // Hiç kod yazmamıza gerek yok!
    // JpaRepository sayesinde save(), findAll(), delete() gibi metodlar hazır gelir.
}