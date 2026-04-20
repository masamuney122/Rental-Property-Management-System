package com.example.Rental.service;

import com.example.Rental.entity.User;
import com.example.Rental.repository.UserRepository;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class CustomUserDetailsService implements UserDetailsService {

    private final UserRepository userRepository;

    public CustomUserDetailsService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String raw) throws UsernameNotFoundException {
        String key = raw == null ? "" : raw.trim();
        User user = userRepository.findByUsername(key)
                .or(() -> userRepository.findByEmail(key.toLowerCase()))
                .orElseThrow(() -> new UsernameNotFoundException("Kullanıcı bulunamadı: " + raw));

        String role = user.getRole() != null && user.getRole().startsWith("ROLE_")
                ? user.getRole().substring(5)
                : (user.getRole() != null ? user.getRole() : "USER");

        return org.springframework.security.core.userdetails.User
                .withUsername(user.getUsername())
                .password(user.getPassword())
                .roles(role)
                .build();
    }
}