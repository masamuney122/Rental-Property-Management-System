package com.example.Rental.controller;

import com.example.Rental.entity.Property;
import com.example.Rental.repository.PropertyRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/properties")
@CrossOrigin(origins = "*") // Tarayıcının (Frontend) Backend'e bağlanabilmesi için bu şart
public class PropertyController {

    private final PropertyRepository propertyRepository;

    public PropertyController(PropertyRepository propertyRepository) {
        this.propertyRepository = propertyRepository;
    }

    // Tüm villaları listelemek için (Frontend burayı kullanacak)
    @GetMapping
    public List<Property> getAllProperties() {
        return propertyRepository.findAll();
    }

    // Yeni villa eklemek istersen (Opsiyonel - Postman için)
    @PostMapping
    public Property createProperty(@RequestBody Property property) {
        return propertyRepository.save(property);
    }
}