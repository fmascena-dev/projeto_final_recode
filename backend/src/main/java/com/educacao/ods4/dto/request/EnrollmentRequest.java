package com.educacao.ods4.dto.request;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

public record EnrollmentRequest(

        @NotNull(message = "ID do aluno é obrigatório")
        Long studentId,

        @NotNull(message = "ID do curso é obrigatório")
        Long courseId,

        @Min(value = 0, message = "Progresso não pode ser negativo")
        @Max(value = 100, message = "Progresso não pode exceder 100")
        Integer progress
) {}
