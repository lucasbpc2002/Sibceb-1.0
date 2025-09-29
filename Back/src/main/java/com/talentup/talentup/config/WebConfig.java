package com.talentup.talentup.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {
    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        // Servir fotos de perfil
        registry.addResourceHandler("/imagens/**")
                .addResourceLocations("file:uploads/imagens");

        // Servir currículos PDF
        registry.addResourceHandler("/curriculos/**")
                .addResourceLocations("file:uploads/curriculos/");
    }
}

