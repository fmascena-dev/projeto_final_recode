package com.educacao.ods4.entity;

import com.educacao.ods4.enums.CourseCategory;
import com.educacao.ods4.enums.CourseLevel;
import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "courses")
public class Course {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private CourseCategory category;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private CourseLevel level;

    @Column(nullable = false)
    private Integer durationHours;

    private Integer maxStudents;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "institution_id")
    private Institution institution;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "instructor_id")
    private User instructor;

    @Column(nullable = false)
    private Boolean active = true;

    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    private LocalDateTime updatedAt;

    public Course() {}

    public Long getId() { return id; }
    public String getTitle() { return title; }
    public String getDescription() { return description; }
    public CourseCategory getCategory() { return category; }
    public CourseLevel getLevel() { return level; }
    public Integer getDurationHours() { return durationHours; }
    public Integer getMaxStudents() { return maxStudents; }
    public Institution getInstitution() { return institution; }
    public User getInstructor() { return instructor; }
    public Boolean getActive() { return active; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }

    public void setTitle(String title) { this.title = title; }
    public void setDescription(String description) { this.description = description; }
    public void setCategory(CourseCategory category) { this.category = category; }
    public void setLevel(CourseLevel level) { this.level = level; }
    public void setDurationHours(Integer durationHours) { this.durationHours = durationHours; }
    public void setMaxStudents(Integer maxStudents) { this.maxStudents = maxStudents; }
    public void setInstitution(Institution institution) { this.institution = institution; }
    public void setInstructor(User instructor) { this.instructor = instructor; }
    public void setActive(Boolean active) { this.active = active; }
}
