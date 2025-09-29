package com.talentup.talentup.repositories;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.talentup.talentup.models.FaseFinal;

@Repository
public interface FaseFinalRepository extends JpaRepository<FaseFinal, Long> {

    Optional<FaseFinal> findByVagaId(Long vagaId);


}