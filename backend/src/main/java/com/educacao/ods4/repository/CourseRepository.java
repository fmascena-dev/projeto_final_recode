package com.educacao.ods4.repository;

import com.educacao.ods4.entity.Course;
import com.educacao.ods4.enums.CourseCategory;
import com.educacao.ods4.enums.CourseLevel;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CourseRepository extends JpaRepository<Course, Long> {

    List<Course> findByCategory(CourseCategory category);

    List<Course> findByLevel(CourseLevel level);

    List<Course> findByInstitutionId(Long institutionId);

    List<Course> findByInstructorId(Long instructorId);

    List<Course> findByActive(Boolean active);
}
