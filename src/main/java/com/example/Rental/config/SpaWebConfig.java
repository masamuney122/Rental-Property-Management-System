package com.example.Rental.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ViewControllerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class SpaWebConfig implements WebMvcConfigurer {

    @Override
    public void addViewControllers(ViewControllerRegistry registry) {
        // Forward all SPA routes to index.html so React Router handles them.
        // Exclude /api/** and /auth/** which are handled by controllers.
        registry.addViewController("/login").setViewName("forward:/index.html");
        registry.addViewController("/register").setViewName("forward:/index.html");
        registry.addViewController("/properties").setViewName("forward:/index.html");
        registry.addViewController("/reservations").setViewName("forward:/index.html");
    }
}
