package com.educacao.ods4.dto.request;

import com.educacao.ods4.enums.InstitutionType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record InstitutionRequest(

        @NotBlank(message = "Nome da instituição é obrigatório")
        @Size(min = 2, max = 150, message = "Nome deve ter entre 2 e 150 caracteres")
        String name,

        @NotNull(message = "Tipo da instituição é obrigatório")
        InstitutionType type,

        @NotBlank(message = "Endereço é obrigatório")
        String address,

        @NotBlank(message = "Cidade é obrigatória")
        String city,

        @NotBlank(message = "Estado é obrigatório")
        @Size(min = 2, max = 2, message = "Estado deve conter a sigla com 2 letras")
        String state,

        String website
) {}
