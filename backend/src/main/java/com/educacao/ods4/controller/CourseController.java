package com.educacao.ods4.controller;

import com.educacao.ods4.dto.request.CourseRequest;
import com.educacao.ods4.dto.response.CourseResponse;
import com.educacao.ods4.enums.CourseCategory;
import com.educacao.ods4.enums.CourseLevel;
import com.educacao.ods4.service.CourseService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/courses")
public class CourseController {

    private final CourseService courseService;

    public CourseController(CourseService courseService) {
        this.courseService = courseService;
    }

    @GetMapping
    public ResponseEntity<List<CourseResponse>> findAll() {
        return ResponseEntity.ok(courseService.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<CourseResponse> findById(@PathVariable Long id) {
        return ResponseEntity.ok(courseService.findById(id));
    }

    @GetMapping("/category/{category}")
    public ResponseEntity<List<CourseResponse>> findByCategory(@PathVariable CourseCategory category) {
        return ResponseEntity.ok(courseService.findByCategory(category));
    }

    @GetMapping("/level/{level}")
    public ResponseEntity<List<CourseResponse>> findByLevel(@PathVariable CourseLevel level) {
        return ResponseEntity.ok(courseService.findByLevel(level));
    }

    @PostMapping
    public ResponseEntity<CourseResponse> create(@RequestBody @Valid CourseRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(courseService.create(request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<CourseResponse> update(@PathVariable Long id, @RequestBody @Valid CourseRequest request) {
        return ResponseEntity.ok(courseService.update(id, request));
    }

    @PatchMapping("/{id}/toggle-active")
    public ResponseEntity<CourseResponse> toggleActive(@PathVariable Long id) {
        return ResponseEntity.ok(courseService.toggleActive(id));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        courseService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
