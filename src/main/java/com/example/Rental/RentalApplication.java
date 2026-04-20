package com.example.Rental;

import com.example.Rental.entity.User;
import com.example.Rental.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

@SpringBootApplication
public class RentalApplication {

	public static void main(String[] args) {
		SpringApplication.run(RentalApplication.class, args);
	}

	// BURAYA EKLIYORUZ: Uygulama her basladiginda calisir
	@Bean
	CommandLineRunner init(UserRepository userRepository, PasswordEncoder passwordEncoder) {
		return args -> {
			if (userRepository.findByUsername("admin").isEmpty()) {
				User admin = new User();
				admin.setUsername("admin");
				admin.setPassword(passwordEncoder.encode("123456"));
				admin.setEmail("admin@example.com");
				admin.setName("Admin User"); // 'name' alanını mutlaka doldurmalıyız
				admin.setRole("ROLE_ADMIN");
				userRepository.save(admin);
				System.out.println("Sistem: Varsayilan admin kullanicisi olusturuldu.");
			}
		};
	}
}