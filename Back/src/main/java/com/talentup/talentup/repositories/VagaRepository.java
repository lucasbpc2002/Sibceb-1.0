// VagaRepository.java
package com.talentup.talentup.repositories;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.talentup.talentup.models.vagas.StatusVaga;
import com.talentup.talentup.models.vagas.Vaga;
import com.talentup.talentup.models.vagas.departamento;

public interface VagaRepository extends JpaRepository<Vaga, Long> {

    List<Vaga> findByEmpresaId(Long empresaId);

    List<Vaga> findByDepartamento(departamento departamento);

    @Query(value = "SELECT * FROM vaga WHERE status = 'ABERTA' ORDER BY RANDOM() LIMIT 8", nativeQuery = true)
    List<Vaga> find8RandomVagasAbertas();

    @Query("""
    SELECT v FROM Vaga v
    WHERE :agora BETWEEN v.dataInicioInscricao AND v.dataFinalInscricao
    AND v.status = 'ABERTA'
    AND NOT EXISTS (
        SELECT 1 FROM Inscricao i
        WHERE i.vaga = v AND i.candidato.id = :candidatoId
    )
    """)
    List<Vaga> findVagasDisponiveisParaCandidato(Long candidatoId, LocalDateTime agora);

    @Query("""
    SELECT v FROM Vaga v
    WHERE v.departamento = :departamento
    AND v.status = 'ABERTA'
    AND :agora BETWEEN v.dataInicioInscricao AND v.dataFinalInscricao
    AND NOT EXISTS (
        SELECT 1 FROM Inscricao i
        WHERE i.vaga = v AND i.candidato.id = :candidatoId
    )
    """)
    List<Vaga> findByDepartamentoDisponiveisParaCandidato(departamento departamento, Long candidatoId, LocalDateTime agora);

    @Query("""
    SELECT v FROM Vaga v
    WHERE v.departamento = :departamento
    AND v.status = 'ABERTA'
    AND NOT EXISTS (
        SELECT 1 FROM Inscricao i
        WHERE i.vaga = v AND i.candidato.id = :candidatoId
    )
    """)
    List<Vaga> findTodasPorDepartamentoDisponiveis(departamento departamento, Long candidatoId);

    List<Vaga> findByStatus(StatusVaga status);
}