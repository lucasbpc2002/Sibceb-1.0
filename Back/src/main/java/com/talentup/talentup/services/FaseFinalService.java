package com.talentup.talentup.services;

import com.talentup.talentup.dtos.faseFinal.FaseFinalDTO;
import com.talentup.talentup.models.Entrevista;
import com.talentup.talentup.models.FaseFinal;
import com.talentup.talentup.models.Inscricao;
import com.talentup.talentup.models.StatusInscricao;
import com.talentup.talentup.models.vagas.Vaga;
import com.talentup.talentup.repositories.EntrevistaRepository;
import com.talentup.talentup.repositories.FaseFinalRepository;
import com.talentup.talentup.repositories.InscricaoRepository;
import com.talentup.talentup.repositories.VagaRepository;

import jakarta.persistence.EntityNotFoundException;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class FaseFinalService {

    private final FaseFinalRepository faseFinalRepository;
    private final VagaRepository vagaRepository;
    private final InscricaoRepository inscricaoRepository;
    private final EntrevistaRepository entrevistaRepository;

    public FaseFinal criarFaseFinal(FaseFinalDTO dto) {
        Optional<Vaga> vagaOpt = vagaRepository.findById(dto.getVagaId());
        if (vagaOpt.isEmpty()) throw new RuntimeException("Vaga não encontrada");

        FaseFinal faseFinal = new FaseFinal();
        faseFinal.setTitulo(dto.getTitulo());
        faseFinal.setDescricao(dto.getDescricao());
        faseFinal.setDataInicio(dto.getDataInicio());
        faseFinal.setDataFim(dto.getDataFim());
        faseFinal.setLocal(dto.getLocal());
        faseFinal.setObs(dto.getObs());
        faseFinal.setVaga(vagaOpt.get());

        return faseFinalRepository.save(faseFinal);
    }

    public FaseFinalDTO buscarPorVagaId(Long vagaId) {
        FaseFinal faseFinal = faseFinalRepository.findByVagaId(vagaId)
            .orElseThrow(() -> new EntityNotFoundException("Fase final não encontrada para a vaga " + vagaId));
            FaseFinalDTO dto = new FaseFinalDTO();
            dto.setId(faseFinal.getId());
            dto.setTitulo(faseFinal.getTitulo());
            dto.setDescricao(faseFinal.getDescricao());
            dto.setDataInicio(faseFinal.getDataInicio());
            dto.setDataFim(faseFinal.getDataFim());
            dto.setObs(faseFinal.getObs());
            dto.setLocal(faseFinal.getLocal());
            dto.setVagaId(faseFinal.getVaga().getId());
            return dto;

    }

   @Transactional
public void selecionarInscricoes(Long faseFinalId, List<Long> inscricoesIds) {
    FaseFinal faseFinal = faseFinalRepository.findById(faseFinalId)
            .orElseThrow(() -> new RuntimeException("Fase final não encontrada"));

    for (Long inscricaoId : inscricoesIds) {
        Inscricao inscricao = inscricaoRepository.findById(inscricaoId)
                .orElseThrow(() -> new RuntimeException("Inscrição não encontrada"));

        // Atualiza status da inscrição
        inscricao.setStatus(StatusInscricao.FASE_FINAL);

        // Marca todas as entrevistas como concluídas (ajuste conforme sua modelagem)
        if (inscricao.getEntrevistas() != null) {
            for (Entrevista entrevista : inscricao.getEntrevistas()) {
                entrevista.setConcluida(true); // ou entrevista.setStatus("CONCLUIDA");
                entrevistaRepository.save(entrevista);
            }
        }

        inscricaoRepository.save(inscricao);

        // Adiciona inscrição à fase final
        if (!faseFinal.getInscricoesSelecionadas().contains(inscricao)) {
            faseFinal.getInscricoesSelecionadas().add(inscricao);
        }
    }

    faseFinalRepository.save(faseFinal);
}

}
