package com.educacao.ods4.service;

import com.educacao.ods4.dto.request.CourseRequest;
import com.educacao.ods4.dto.response.CourseResponse;
import com.educacao.ods4.entity.Course;
import com.educacao.ods4.entity.Institution;
import com.educacao.ods4.entity.User;
import com.educacao.ods4.enums.CourseCategory;
import com.educacao.ods4.enums.CourseLevel;
import com.educacao.ods4.enums.UserRole;
import com.educacao.ods4.exception.BusinessException;
import com.educacao.ods4.exception.ResourceNotFoundException;
import com.educacao.ods4.repository.CourseRepository;
import com.educacao.ods4.repository.InstitutionRepository;
import com.educacao.ods4.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class CourseService {

    private final CourseRepository courseRepository;
    private final InstitutionRepository institutionRepository;
    private final UserRepository userRepository;

    public CourseService(CourseRepository courseRepository,
                         InstitutionRepository institutionRepository,
                         UserRepository userRepository) {
        this.courseRepository = courseRepository;
        this.institutionRepository = institutionRepository;
        this.userRepository = userRepository;
    }

    @Transactional(readOnly = true)
    public List<CourseResponse> findAll() {
        return courseRepository.findAll().stream()
                .map(CourseResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public CourseResponse findById(Long id) {
        return courseRepository.findById(id)
                .map(CourseResponse::from)
                .orElseThrow(() -> new ResourceNotFoundException("Curso", id));
    }

    @Transactional(readOnly = true)
    public List<CourseResponse> findByCategory(CourseCategory category) {
        return courseRepository.findByCategory(category).stream()
                .map(CourseResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<CourseResponse> findByLevel(CourseLevel level) {
        return courseRepository.findByLevel(level).stream()
                .map(CourseResponse::from)
                .toList();
    }

    @Transactional
    public CourseResponse create(CourseRequest request) {
        Institution institution = resolveInstitution(request.institutionId());
        User instructor = resolveInstructor(request.instructorId());

        Course course = new Course();
        course.setTitle(request.title());
        course.setDescription(request.description());
        course.setCategory(request.category());
        course.setLevel(request.level());
        course.setDurationHours(request.durationHours());
        course.setMaxStudents(request.maxStudents());
        course.setInstitution(institution);
        course.setInstructor(instructor);

        return CourseResponse.from(courseRepository.save(course));
    }

    @Transactional
    public CourseResponse update(Long id, CourseRequest request) {
        Course course = courseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Curso", id));

        Institution institution = resolveInstitution(request.institutionId());
        User instructor = resolveInstructor(request.instructorId());

        course.setTitle(request.title());
        course.setDescription(request.description());
        course.setCategory(request.category());
        course.setLevel(request.level());
        course.setDurationHours(request.durationHours());
        course.setMaxStudents(request.maxStudents());
        course.setInstitution(institution);
        course.setInstructor(instructor);

        return CourseResponse.from(courseRepository.save(course));
    }

    @Transactional
    public void delete(Long id) {
        if (!courseRepository.existsById(id)) {
            throw new ResourceNotFoundException("Curso", id);
        }
        courseRepository.deleteById(id);
    }

    @Transactional
    public CourseResponse toggleActive(Long id) {
        Course course = courseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Curso", id));
        course.setActive(!course.getActive());
        return CourseResponse.from(courseRepository.save(course));
    }

    private Institution resolveInstitution(Long institutionId) {
        if (institutionId == null) return null;
        return institutionRepository.findById(institutionId)
                .orElseThrow(() -> new ResourceNotFoundException("Instituição", institutionId));
    }

    private User resolveInstructor(Long instructorId) {
        if (instructorId == null) return null;
        User instructor = userRepository.findById(instructorId)
                .orElseThrow(() -> new ResourceNotFoundException("Usuário", instructorId));
        if (instructor.getRole() != UserRole.TEACHER && instructor.getRole() != UserRole.ADMIN) {
            throw new BusinessException("O usuário informado não possui o papel de TEACHER ou ADMIN");
        }
        return instructor;
    }
}
