package com.example.Rental.service;

import com.example.Rental.entity.Guest;
import com.example.Rental.entity.Property;
import com.example.Rental.entity.Reservation;
import com.example.Rental.repository.GuestRepository;
import com.example.Rental.repository.PropertyRepository;
import com.example.Rental.repository.ReservationRepository;
import org.springframework.stereotype.Service;

import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Optional;

@Service
public class ReservationService {

    private final ReservationRepository reservationRepository;
    private final PropertyRepository propertyRepository;
    private final GuestRepository guestRepository;

    public ReservationService(ReservationRepository reservationRepository,
                              PropertyRepository propertyRepository,
                              GuestRepository guestRepository) {
        this.reservationRepository = reservationRepository;
        this.propertyRepository = propertyRepository;
        this.guestRepository = guestRepository;
    }

    public List<Reservation> findAll() {
        return reservationRepository.findAll();
    }

    public Optional<Reservation> findById(Long id) {
        return reservationRepository.findById(id);
    }

    public Reservation createReservation(Reservation reservation) {
        // 1. Validate and load property
        Property property = propertyRepository.findById(reservation.getProperty().getId())
                .orElseThrow(() -> new RuntimeException("Mülk bulunamadı!"));

        // 2. Handle guest — if guest has no ID, it's a new guest to be saved first
        Guest guest = reservation.getGuest();
        if (guest != null) {
            if (guest.getId() == null) {
                // New guest — save to database
                guest = guestRepository.save(guest);
            } else {
                // Existing guest — fetch from database
                guest = guestRepository.findById(guest.getId())
                        .orElseThrow(() -> new RuntimeException("Misafir bulunamadı!"));
            }
        }

        // 3. Overlap check (allow same-day check-in/check-out)
        List<Reservation> conflicts = reservationRepository.findOverlappingReservations(
                property.getId(),
                reservation.getCheckInDate(),
                reservation.getCheckOutDate());

        if (!conflicts.isEmpty()) {
            throw new RuntimeException("Üzgünüz, bu tarihler arasında mülk zaten dolu!");
        }

        // 4. Calculate pricing
        long nights = ChronoUnit.DAYS.between(reservation.getCheckInDate(), reservation.getCheckOutDate());

        Double dailyPrice = reservation.getDailyPrice() != null
                ? reservation.getDailyPrice()
                : property.getDailyPrice();

        if (dailyPrice == null) {
            dailyPrice = 0.0;
        }

        reservation.setDailyPrice(dailyPrice);
        double totalPrice = nights * dailyPrice;
        reservation.setTotalPrice(totalPrice);
        reservation.setProperty(property);
        reservation.setGuest(guest);

        if (reservation.getStatus() == null) {
            reservation.setStatus(com.example.Rental.entity.ReservationStatus.UNPAID);
        }

        return reservationRepository.save(reservation);
    }

    public Reservation updateReservation(Long id, Reservation updated) {
        Reservation existing = reservationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Rezervasyon bulunamadı! ID: " + id));

        // Update fields
        if (updated.getCheckInDate() != null) existing.setCheckInDate(updated.getCheckInDate());
        if (updated.getCheckOutDate() != null) existing.setCheckOutDate(updated.getCheckOutDate());
        if (updated.getAdults() != null) existing.setAdults(updated.getAdults());
        if (updated.getChildren() != null) existing.setChildren(updated.getChildren());
        if (updated.getDailyPrice() != null) existing.setDailyPrice(updated.getDailyPrice());
        if (updated.getDeposit() != null) existing.setDeposit(updated.getDeposit());
        if (updated.getStatus() != null) existing.setStatus(updated.getStatus());

        // Recalculate totalPrice if dates or dailyPrice changed
        if (existing.getCheckInDate() != null && existing.getCheckOutDate() != null && existing.getDailyPrice() != null) {
            long nights = ChronoUnit.DAYS.between(existing.getCheckInDate(), existing.getCheckOutDate());
            existing.setTotalPrice(nights * existing.getDailyPrice());
        }

        // If property is being changed, validate
        if (updated.getProperty() != null && updated.getProperty().getId() != null) {
            Property property = propertyRepository.findById(updated.getProperty().getId())
                    .orElseThrow(() -> new RuntimeException("Mülk bulunamadı!"));
            existing.setProperty(property);
        }

        return reservationRepository.save(existing);
    }

    public void deleteReservation(Long id) {
        if (!reservationRepository.existsById(id)) {
            throw new RuntimeException("Rezervasyon bulunamadı! ID: " + id);
        }
        reservationRepository.deleteById(id);
    }
}