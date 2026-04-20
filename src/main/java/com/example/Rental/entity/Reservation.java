package com.example.Rental.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;

@Entity
@Table(name = "reservations")
@Data
public class Reservation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private LocalDate checkInDate;
    private LocalDate checkOutDate;
    private Double totalPrice;
    private Integer adults;
    private Integer children;
    private Double dailyPrice;
    private Double deposit;

    @Enumerated(EnumType.STRING)
    @Column(columnDefinition = "varchar(255) default 'UNPAID'")
    private ReservationStatus status = ReservationStatus.UNPAID;

    @ManyToOne // Birçok rezervasyon bir mülke ait olabilir
    @JoinColumn(name = "property_id")
    private Property property;

    @ManyToOne // Birçok rezervasyon bir misafire ait olabilir
    @JoinColumn(name = "guest_id")
    private Guest guest;
}