package com.talentup.talentup.repositories;

import com.talentup.talentup.models.Entrevista;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface EntrevistaRepository extends JpaRepository<Entrevista, Long> {

    List<Entrevista> findByInscricao_Id(Long inscricaoId);

    @Query("""
        SELECT e 
        FROM Entrevista e 
        WHERE e.inscricao.vaga.id = :vagaId 
          AND e.inscricao.status <> com.talentup.talentup.models.StatusInscricao.RECUSADA
          AND e.inscricao.status <> com.talentup.talentup.models.StatusInscricao.FASE_FINAL
    """)
    List<Entrevista> findByVagaId(@Param("vagaId") Long vagaId);

    @Query("SELECT e FROM Entrevista e WHERE e.concluida = false ORDER BY e.dataHora ASC")
    List<Entrevista> findAllNaoConcluidasOrderByData();

}
