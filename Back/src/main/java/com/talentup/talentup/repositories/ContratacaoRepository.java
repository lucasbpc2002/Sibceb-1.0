package com.talentup.talentup.repositories;

import com.talentup.talentup.models.Contratacao;
import com.talentup.talentup.models.FaseFinal;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ContratacaoRepository extends JpaRepository<Contratacao, Long> {
    boolean existsByInscricaoIdAndAtivoTrue(Long inscricaoId);
    Optional<Contratacao> findByFaseFinalId(Long faseFinalId);
    List<Contratacao> findAllByVagaId(Long vagaId);

    List<Contratacao> findByAtivoTrueAndVagaEmpresaId(Long empresaId);

    @Query("SELECT f FROM FaseFinal f LEFT JOIN FETCH f.inscricoesSelecionadas WHERE f.id = :id")
    Optional<FaseFinal> findByIdWithInscricoesSelecionadas(@Param("id") Long id);

    boolean existsByCandidatoIdAndAtivoTrue(Long candidatoId);
    List<Contratacao> findByCandidatoIdAndAtivoTrue(Long candidatoId);

}
