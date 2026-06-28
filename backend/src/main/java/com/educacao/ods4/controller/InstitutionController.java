package com.educacao.ods4.controller;

import com.educacao.ods4.dto.request.InstitutionRequest;
import com.educacao.ods4.dto.response.InstitutionResponse;
import com.educacao.ods4.enums.InstitutionType;
import com.educacao.ods4.service.InstitutionService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/institutions")
public class InstitutionController {

    private final InstitutionService institutionService;

    public InstitutionController(InstitutionService institutionService) {
        this.institutionService = institutionService;
    }

    @GetMapping
    public ResponseEntity<List<InstitutionResponse>> findAll() {
        return ResponseEntity.ok(institutionService.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<InstitutionResponse> findById(@PathVariable Long id) {
        return ResponseEntity.ok(institutionService.findById(id));
    }

    @GetMapping("/type/{type}")
    public ResponseEntity<List<InstitutionResponse>> findByType(@PathVariable InstitutionType type) {
        return ResponseEntity.ok(institutionService.findByType(type));
    }

    @GetMapping("/city/{city}")
    public ResponseEntity<List<InstitutionResponse>> findByCity(@PathVariable String city) {
        return ResponseEntity.ok(institutionService.findByCity(city));
    }

    @PostMapping
    public ResponseEntity<InstitutionResponse> create(@RequestBody @Valid InstitutionRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(institutionService.create(request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<InstitutionResponse> update(@PathVariable Long id, @RequestBody @Valid InstitutionRequest request) {
        return ResponseEntity.ok(institutionService.update(id, request));
    }

    @PatchMapping("/{id}/toggle-active")
    public ResponseEntity<InstitutionResponse> toggleActive(@PathVariable Long id) {
        return ResponseEntity.ok(institutionService.toggleActive(id));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        institutionService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
