package com.talentup.talentup.services;

import com.talentup.talentup.dtos.vaga.VagaResponseDTO;
import com.talentup.talentup.models.vagas.Vaga;
import com.talentup.talentup.models.vagas.departamento;
import com.talentup.talentup.repositories.VagaRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class VagaService {
    private final VagaRepository vagaRepository;

    public VagaService(VagaRepository vagaRepository) {
        this.vagaRepository = vagaRepository;
    }

    public VagaResponseDTO toResponseDTO(Vaga v) {
        VagaResponseDTO dto = new VagaResponseDTO();
        dto.setId(v.getId());
        dto.setTitulo(v.getTitulo());
        dto.setDescricao(v.getDescricao());
        dto.setBeneficios(v.getBeneficios());
        dto.setDepartamento(v.getDepartamento() != null ? v.getDepartamento().name() : "Não informado");
        dto.setTipoVaga(v.getTipoVaga() != null ? v.getTipoVaga().getStatus() : "Não informado");
        dto.setStatus(v.getStatus() != null ? v.getStatus().getStatus() : "Não informado");
        dto.setModalidadeVaga(v.getModalidadeVaga() != null ? v.getModalidadeVaga().getStatus() : "Não informado");
        dto.setRemuneracao(v.getRemuneracao());
        dto.setFasesSelecao(v.getFasesSelecao());
        dto.setEmpresaNome(v.getEmpresa() != null ? v.getEmpresa().getNomeEmpresarial() : null);
        dto.setDataInicioInscricao(v.getDataInicioInscricao());
        dto.setDataFinalInscricao(v.getDataFinalInscricao());

        if (v.getEmpresa() != null) {
            var empresa = v.getEmpresa();
            String local = String.format("%s, %d, %s, %s - %s",
                    empresa.getRua(),
                    empresa.getNumero(),
                    empresa.getBairro(),
                    empresa.getCidade(),
                    empresa.getEstado());
            dto.setLocal(local);
        } else {
            dto.setLocal(null);
        }

        return dto;
    }

    public List<VagaResponseDTO> listarVagas() {
        List<Vaga> vagas = vagaRepository.findAll();
        return vagas.stream()
                .map(this::toResponseDTO)
                .collect(Collectors.toList());
    }

    public VagaResponseDTO buscarVagaPorId(Long id) {
        return vagaRepository.findById(id)
                .map(this::toResponseDTO)
                .orElse(null);
    }

    public List<VagaResponseDTO> listarPorDepartamentoParaCandidato(departamento dep, Long candidatoId) {
        LocalDateTime agora = LocalDateTime.now();
        List<Vaga> vagas = vagaRepository.findByDepartamentoDisponiveisParaCandidato(dep, candidatoId, agora);
        return vagas.stream()
                .map(this::toResponseDTO)
                .collect(Collectors.toList());
    }

    public List<VagaResponseDTO> listarTodasPorDepartamentoParaCandidato(departamento dep, Long candidatoId) {
        List<Vaga> vagas = vagaRepository.findTodasPorDepartamentoDisponiveis(dep, candidatoId);
        return vagas.stream()
                .map(this::toResponseDTO)
                .collect(Collectors.toList());
    }
}
