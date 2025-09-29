package com.talentup.talentup.services;

import com.talentup.talentup.dtos.candidato.CandidatoResponseDTO;
import com.talentup.talentup.dtos.inscricao.InscricaoRequestDTO;
import com.talentup.talentup.dtos.inscricao.InscricaoResponseDTO;
import com.talentup.talentup.dtos.vaga.VagaResponseDTO;
import com.talentup.talentup.models.Candidato;
import com.talentup.talentup.models.Entrevista;
import com.talentup.talentup.models.Inscricao;
import com.talentup.talentup.models.StatusInscricao;
import com.talentup.talentup.models.vagas.Vaga;
import com.talentup.talentup.repositories.CandidatoRepository;
import com.talentup.talentup.repositories.InscricaoRepository;
import com.talentup.talentup.repositories.VagaRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class InscricaoService {

    @Autowired
    private InscricaoRepository inscricaoRepository;

    @Autowired
    private VagaRepository vagaRepository;

    @Autowired
    private CandidatoRepository candidatoRepository;

    public InscricaoResponseDTO inscrever(InscricaoRequestDTO dto) {
        Optional<Vaga> vagaOpt = vagaRepository.findById(dto.getVagaId());
        Optional<Candidato> candidatoOpt = candidatoRepository.findById(dto.getCandidatoId());

        if (vagaOpt.isEmpty() || candidatoOpt.isEmpty()) {
            throw new RuntimeException("Vaga ou Candidato não encontrado.");
        }

        Inscricao inscricao = new Inscricao();
        inscricao.setVaga(vagaOpt.get());
        inscricao.setCandidato(candidatoOpt.get());
        inscricao.setStatus(dto.getStatus());
        inscricao.setDataInscricao(dto.getDataInscricao());

        Inscricao salva = inscricaoRepository.save(inscricao);

        return toResponseDTO(salva);
    }

    public List<InscricaoResponseDTO> listarPorVaga(Long vagaId) {
        Optional<Vaga> vagaOpt = vagaRepository.findById(vagaId);
        if (vagaOpt.isEmpty()) {
            throw new RuntimeException("Vaga não encontrada.");
        }

        List<Inscricao> inscricoes = inscricaoRepository.findByVaga(vagaOpt.get());

        return inscricoes.stream().map(this::toResponseDTO).collect(Collectors.toList());
    }

    public List<InscricaoResponseDTO> listarPorCandidato(Long candidatoId) {
        Optional<Candidato> candidatoOpt = candidatoRepository.findById(candidatoId);
        if (candidatoOpt.isEmpty()) {
            throw new RuntimeException("Candidato não encontrado.");
        }

        List<Inscricao> inscricoes = inscricaoRepository.findByCandidato(candidatoOpt.get());

        return inscricoes.stream().map(this::toResponseDTO).collect(Collectors.toList());
    }

    public void cancelarInscricao(Long id) {
        if (!inscricaoRepository.existsById(id)) {
            throw new RuntimeException("Inscrição não encontrada.");
        }
        inscricaoRepository.deleteById(id);
    }

    public void reprovarCandidatosNaoContratados(Vaga vaga) {
        List<Inscricao> inscricoes = inscricaoRepository.findByVaga(vaga);
        for (Inscricao inscricao : inscricoes) {
            if (inscricao.getStatus() != StatusInscricao.CONTRATADO &&
                    inscricao.getStatus() != StatusInscricao.RECUSADA &&
                    inscricao.getStatus() != StatusInscricao.FIM_CONTRATO) {
                inscricao.setStatus(StatusInscricao.RECUSADA);
                inscricaoRepository.save(inscricao);
            }
        }
    }

    private InscricaoResponseDTO toResponseDTO(Inscricao inscricao) {
        InscricaoResponseDTO dto = new InscricaoResponseDTO();
        dto.setId(inscricao.getId());
        dto.setStatus(inscricao.getStatus().getStatus());
        dto.setDataInscricao(inscricao.getDataInscricao());

        List<Long> entrevistaIds = inscricao.getEntrevistas().stream()
                .map(Entrevista::getId)
                .collect(Collectors.toList());
        dto.setEntrevistaIds(entrevistaIds);

        CandidatoResponseDTO candidatoDTO = new CandidatoResponseDTO(inscricao.getCandidato(), inscricao.getId());
        dto.setCandidato(candidatoDTO);

        VagaResponseDTO vagaDTO = new VagaResponseDTO();
        vagaDTO.setId(inscricao.getVaga().getId());
        vagaDTO.setTitulo(inscricao.getVaga().getTitulo());
        vagaDTO.setDescricao(inscricao.getVaga().getDescricao());
        vagaDTO.setRemuneracao(inscricao.getVaga().getRemuneracao());
        vagaDTO.setEmpresaNome(inscricao.getVaga().getEmpresa().getNomeEmpresarial() + " - " + inscricao.getVaga().getEmpresa().getFantasia());
        vagaDTO.setTipoVaga(inscricao.getVaga().getTipoVaga().getStatus());
        vagaDTO.setModalidadeVaga(inscricao.getVaga().getModalidadeVaga().getStatus());
        vagaDTO.setFasesSelecao(inscricao.getVaga().getFasesSelecao());
        vagaDTO.setDataInicioInscricao(inscricao.getVaga().getDataInicioInscricao());
        vagaDTO.setDataFinalInscricao(inscricao.getVaga().getDataFinalInscricao());
        dto.setVaga(vagaDTO);

        return dto;
    }

    // NOVO MÉTODO para buscar candidato pelo ID da inscrição
    public CandidatoResponseDTO buscarCandidatoPorInscricao(Long inscricaoId) {
        Optional<Inscricao> inscricaoOpt = inscricaoRepository.findById(inscricaoId);
        if (inscricaoOpt.isEmpty()) {
            throw new RuntimeException("Inscrição não encontrada.");
        }
        Inscricao inscricao = inscricaoOpt.get();
        Candidato candidato = inscricao.getCandidato();
        if (candidato == null) {
            throw new RuntimeException("Candidato não encontrado para essa inscrição.");
        }
        return new CandidatoResponseDTO(candidato, inscricao.getId());
    }
}
