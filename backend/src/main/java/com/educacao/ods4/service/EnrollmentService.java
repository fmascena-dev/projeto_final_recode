package com.educacao.ods4.service;

import com.educacao.ods4.dto.request.EnrollmentRequest;
import com.educacao.ods4.dto.response.EnrollmentResponse;
import com.educacao.ods4.entity.Course;
import com.educacao.ods4.entity.Enrollment;
import com.educacao.ods4.entity.User;
import com.educacao.ods4.enums.EnrollmentStatus;
import com.educacao.ods4.enums.UserRole;
import com.educacao.ods4.exception.BusinessException;
import com.educacao.ods4.exception.ResourceNotFoundException;
import com.educacao.ods4.repository.CourseRepository;
import com.educacao.ods4.repository.EnrollmentRepository;
import com.educacao.ods4.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class EnrollmentService {

    private final EnrollmentRepository enrollmentRepository;
    private final UserRepository userRepository;
    private final CourseRepository courseRepository;

    public EnrollmentService(EnrollmentRepository enrollmentRepository,
                             UserRepository userRepository,
                             CourseRepository courseRepository) {
        this.enrollmentRepository = enrollmentRepository;
        this.userRepository = userRepository;
        this.courseRepository = courseRepository;
    }

    @Transactional(readOnly = true)
    public List<EnrollmentResponse> findAll() {
        return enrollmentRepository.findAll().stream()
                .map(EnrollmentResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public EnrollmentResponse findById(Long id) {
        return enrollmentRepository.findById(id)
                .map(EnrollmentResponse::from)
                .orElseThrow(() -> new ResourceNotFoundException("Matrícula", id));
    }

    @Transactional(readOnly = true)
    public List<EnrollmentResponse> findByStudent(Long studentId) {
        return enrollmentRepository.findByStudentId(studentId).stream()
                .map(EnrollmentResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<EnrollmentResponse> findByCourse(Long courseId) {
        return enrollmentRepository.findByCourseId(courseId).stream()
                .map(EnrollmentResponse::from)
                .toList();
    }

    @Transactional
    public EnrollmentResponse create(EnrollmentRequest request) {
        User student = userRepository.findById(request.studentId())
                .orElseThrow(() -> new ResourceNotFoundException("Usuário", request.studentId()));

        if (student.getRole() != UserRole.STUDENT) {
            throw new BusinessException("Somente usuários com papel STUDENT podem ser matriculados");
        }

        Course course = courseRepository.findById(request.courseId())
                .orElseThrow(() -> new ResourceNotFoundException("Curso", request.courseId()));

        if (!course.getActive()) {
            throw new BusinessException("Não é possível se matricular em um curso inativo");
        }

        if (enrollmentRepository.existsByStudentIdAndCourseId(request.studentId(), request.courseId())) {
            throw new BusinessException("Aluno já está matriculado neste curso");
        }

        if (course.getMaxStudents() != null) {
            long enrolled = enrollmentRepository.countByCourseId(course.getId());
            if (enrolled >= course.getMaxStudents()) {
                throw new BusinessException("Curso atingiu o limite máximo de alunos");
            }
        }

        Enrollment enrollment = new Enrollment();
        enrollment.setStudent(student);
        enrollment.setCourse(course);

        return EnrollmentResponse.from(enrollmentRepository.save(enrollment));
    }

    @Transactional
    public EnrollmentResponse update(Long id, EnrollmentRequest request) {
        Enrollment enrollment = enrollmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Matrícula", id));

        if (request.progress() != null) {
            enrollment.setProgress(request.progress());
        }

        return EnrollmentResponse.from(enrollmentRepository.save(enrollment));
    }

    @Transactional
    public EnrollmentResponse updateStatus(Long id, EnrollmentStatus status) {
        Enrollment enrollment = enrollmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Matrícula", id));

        enrollment.setStatus(status);

        if (status == EnrollmentStatus.COMPLETED) {
            enrollment.setProgress(100);
            enrollment.setCompletedAt(LocalDateTime.now());
        }

        return EnrollmentResponse.from(enrollmentRepository.save(enrollment));
    }

    @Transactional
    public void delete(Long id) {
        if (!enrollmentRepository.existsById(id)) {
            throw new ResourceNotFoundException("Matrícula", id);
        }
        enrollmentRepository.deleteById(id);
    }
}
