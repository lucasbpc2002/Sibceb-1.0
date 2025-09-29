package com.talentup.talentup.services;

import com.talentup.talentup.dtos.entrevista.EntrevistaRequestDTO;
import com.talentup.talentup.models.Entrevista;
import com.talentup.talentup.models.Inscricao;
import com.talentup.talentup.models.StatusInscricao;
import com.talentup.talentup.repositories.EntrevistaRepository;
import com.talentup.talentup.repositories.InscricaoRepository;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class EntrevistaService {

    private final EntrevistaRepository entrevistaRepo;
    private final InscricaoRepository inscricaoRepo;

    public EntrevistaService(EntrevistaRepository entrevistaRepo, InscricaoRepository inscricaoRepo) {
        this.entrevistaRepo = entrevistaRepo;
        this.inscricaoRepo = inscricaoRepo;
    }

    @Transactional
    public Entrevista cadastrarEntrevista(EntrevistaRequestDTO dto) {
        Inscricao inscricao = inscricaoRepo.findById(dto.inscricaoId())
                .orElseThrow(() -> new IllegalArgumentException("Inscrição não encontrada"));

        inscricao.setStatus(StatusInscricao.ENTREVISTA);
        inscricaoRepo.save(inscricao);

        Entrevista entrevista = new Entrevista();
        entrevista.setDataHora(dto.dataHora());
        entrevista.setTipoEntrevista(dto.tipoEntrevista());
        entrevista.setLocal(dto.local());
        entrevista.setObservacoes(dto.observacoes());
        entrevista.setInscricao(inscricao);

        return entrevistaRepo.save(entrevista);
    }

    @Transactional
    public void cancelarEntrevista(Long entrevistaId) {
        Entrevista entrevista = entrevistaRepo.findById(entrevistaId)
                .orElseThrow(() -> new RuntimeException("Entrevista não encontrada."));

        Inscricao inscricao = entrevista.getInscricao();
        inscricao.setStatus(StatusInscricao.PENDENTE);

        inscricaoRepo.save(inscricao);

        entrevistaRepo.deleteById(entrevistaId);
    }

    public List<Entrevista> listarPorInscricao(Long inscricaoId) {
        return entrevistaRepo.findByInscricao_Id(inscricaoId);
    }

    public List<Entrevista> listarTodasNaoConcluidasOrdenadas() {
        return entrevistaRepo.findAllNaoConcluidasOrderByData();
    }

    public List<Entrevista> listarPorVaga(Long vagaId) {
        return entrevistaRepo.findByVagaId(vagaId);
    }

}
