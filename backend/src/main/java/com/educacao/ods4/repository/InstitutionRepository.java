package com.educacao.ods4.repository;

import com.educacao.ods4.entity.Institution;
import com.educacao.ods4.enums.InstitutionType;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface InstitutionRepository extends JpaRepository<Institution, Long> {

    List<Institution> findByType(InstitutionType type);

    List<Institution> findByCity(String city);

    List<Institution> findByState(String state);

    List<Institution> findByActive(Boolean active);

    boolean existsByNameAndCity(String name, String city);
}
