package com.example.Rental.repository;

import com.example.Rental.entity.Reservation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface ReservationRepository extends JpaRepository<Reservation, Long> {

    // Service katmanında çağırdığın metodun adı burada birebir aynı olmalı
    @Query("SELECT r FROM Reservation r WHERE r.property.id = :propertyId " +
            "AND (:startDate < r.checkOutDate AND :endDate > r.checkInDate)")
    List<Reservation> findOverlappingReservations(
            @Param("propertyId") Long propertyId,
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate);
}