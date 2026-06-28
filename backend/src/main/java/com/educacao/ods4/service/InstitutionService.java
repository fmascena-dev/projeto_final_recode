package com.educacao.ods4.service;

import com.educacao.ods4.dto.request.InstitutionRequest;
import com.educacao.ods4.dto.response.InstitutionResponse;
import com.educacao.ods4.entity.Institution;
import com.educacao.ods4.enums.InstitutionType;
import com.educacao.ods4.exception.BusinessException;
import com.educacao.ods4.exception.ResourceNotFoundException;
import com.educacao.ods4.repository.InstitutionRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class InstitutionService {

    private final InstitutionRepository institutionRepository;

    public InstitutionService(InstitutionRepository institutionRepository) {
        this.institutionRepository = institutionRepository;
    }

    @Transactional(readOnly = true)
    public List<InstitutionResponse> findAll() {
        return institutionRepository.findAll().stream()
                .map(InstitutionResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public InstitutionResponse findById(Long id) {
        return institutionRepository.findById(id)
                .map(InstitutionResponse::from)
                .orElseThrow(() -> new ResourceNotFoundException("Instituição", id));
    }

    @Transactional(readOnly = true)
    public List<InstitutionResponse> findByType(InstitutionType type) {
        return institutionRepository.findByType(type).stream()
                .map(InstitutionResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<InstitutionResponse> findByCity(String city) {
        return institutionRepository.findByCity(city).stream()
                .map(InstitutionResponse::from)
                .toList();
    }

    @Transactional
    public InstitutionResponse create(InstitutionRequest request) {
        if (institutionRepository.existsByNameAndCity(request.name(), request.city())) {
            throw new BusinessException(
                    "Já existe uma instituição com o nome '%s' na cidade '%s'".formatted(request.name(), request.city())
            );
        }

        Institution institution = new Institution();
        institution.setName(request.name());
        institution.setType(request.type());
        institution.setAddress(request.address());
        institution.setCity(request.city());
        institution.setState(request.state().toUpperCase());
        institution.setWebsite(request.website());

        return InstitutionResponse.from(institutionRepository.save(institution));
    }

    @Transactional
    public InstitutionResponse update(Long id, InstitutionRequest request) {
        Institution institution = institutionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Instituição", id));

        institution.setName(request.name());
        institution.setType(request.type());
        institution.setAddress(request.address());
        institution.setCity(request.city());
        institution.setState(request.state().toUpperCase());
        institution.setWebsite(request.website());

        return InstitutionResponse.from(institutionRepository.save(institution));
    }

    @Transactional
    public void delete(Long id) {
        if (!institutionRepository.existsById(id)) {
            throw new ResourceNotFoundException("Instituição", id);
        }
        institutionRepository.deleteById(id);
    }

    @Transactional
    public InstitutionResponse toggleActive(Long id) {
        Institution institution = institutionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Instituição", id));
        institution.setActive(!institution.getActive());
        return InstitutionResponse.from(institutionRepository.save(institution));
    }
}
