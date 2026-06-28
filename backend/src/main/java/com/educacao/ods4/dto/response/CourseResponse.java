package com.educacao.ods4.dto.response;

import com.educacao.ods4.entity.Course;
import com.educacao.ods4.enums.CourseCategory;
import com.educacao.ods4.enums.CourseLevel;

import java.time.LocalDateTime;

public record CourseResponse(
        Long id,
        String title,
        String description,
        CourseCategory category,
        CourseLevel level,
        Integer durationHours,
        Integer maxStudents,
        Long institutionId,
        String institutionName,
        Long instructorId,
        String instructorName,
        Boolean active,
        LocalDateTime createdAt
) {
    public static CourseResponse from(Course course) {
        return new CourseResponse(
                course.getId(),
                course.getTitle(),
                course.getDescription(),
                course.getCategory(),
                course.getLevel(),
                course.getDurationHours(),
                course.getMaxStudents(),
                course.getInstitution() != null ? course.getInstitution().getId() : null,
                course.getInstitution() != null ? course.getInstitution().getName() : null,
                course.getInstructor() != null ? course.getInstructor().getId() : null,
                course.getInstructor() != null ? course.getInstructor().getName() : null,
                course.getActive(),
                course.getCreatedAt()
        );
    }
}
