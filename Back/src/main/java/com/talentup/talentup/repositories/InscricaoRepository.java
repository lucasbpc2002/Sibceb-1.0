package com.talentup.talentup.repositories;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.talentup.talentup.models.Candidato;
import com.talentup.talentup.models.FaseFinal;
import com.talentup.talentup.models.Inscricao;
import com.talentup.talentup.models.vagas.Vaga;

@Repository
public interface InscricaoRepository extends JpaRepository<Inscricao, Long> {
    List<Inscricao> findByVaga(Vaga vaga);
    List<Inscricao> findByCandidato(Candidato candidato);

}
