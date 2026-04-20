package com.example.Rental.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "properties") // Veritabanındaki tablo adı
@Data // Getter, Setter, toString metodlarını otomatik oluşturur
@NoArgsConstructor // Parametresiz constructor
@AllArgsConstructor // Tüm alanları içeren constructor
public class Property {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY) // ID'yi MySQL otomatik artırır
    private Long id;

    private String name;        // Örn: "Ege Apartman No:5"
    private String address;     // Örn: "Bornova, İzmir"
    private Double dailyPrice;  // Gecelik fiyat
    private Integer capacity;   // Kaç kişilik?
    private String description; // Ev hakkında kısa bilgi
}