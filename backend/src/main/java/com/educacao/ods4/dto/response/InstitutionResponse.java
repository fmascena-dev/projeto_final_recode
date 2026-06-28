package com.educacao.ods4.dto.response;

import com.educacao.ods4.entity.Institution;
import com.educacao.ods4.enums.InstitutionType;

import java.time.LocalDateTime;

public record InstitutionResponse(
        Long id,
        String name,
        InstitutionType type,
        String address,
        String city,
        String state,
        String website,
        Boolean active,
        LocalDateTime createdAt
) {
    public static InstitutionResponse from(Institution institution) {
        return new InstitutionResponse(
                institution.getId(),
                institution.getName(),
                institution.getType(),
                institution.getAddress(),
                institution.getCity(),
                institution.getState(),
                institution.getWebsite(),
                institution.getActive(),
                institution.getCreatedAt()
        );
    }
}
