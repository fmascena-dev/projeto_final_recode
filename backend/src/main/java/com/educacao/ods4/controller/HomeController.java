package com.educacao.ods4.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/")
public class HomeController {

    @GetMapping
    public Map<String, Object> info() {
        return Map.of(
            "api", "ODS 4 — Educação de Qualidade",
            "version", "1.0.0",
            "status", "running",
            "endpoints", Map.of(
                "users", "/api/users",
                "institutions", "/api/institutions",
                "courses", "/api/courses",
                "enrollments", "/api/enrollments"
            )
        );
    }
}
