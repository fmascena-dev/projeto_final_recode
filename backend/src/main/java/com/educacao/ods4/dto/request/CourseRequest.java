package com.educacao.ods4.dto.request;

import com.educacao.ods4.enums.CourseCategory;
import com.educacao.ods4.enums.CourseLevel;
import jakarta.validation.constraints.*;

public record CourseRequest(

        @NotBlank(message = "Título é obrigatório")
        @Size(min = 3, max = 150, message = "Título deve ter entre 3 e 150 caracteres")
        String title,

        String description,

        @NotNull(message = "Categoria é obrigatória")
        CourseCategory category,

        @NotNull(message = "Nível é obrigatório")
        CourseLevel level,

        @NotNull(message = "Carga horária é obrigatória")
        @Positive(message = "Carga horária deve ser maior que zero")
        Integer durationHours,

        @Positive(message = "Máximo de alunos deve ser maior que zero")
        Integer maxStudents,

        Long institutionId,

        Long instructorId
) {}
