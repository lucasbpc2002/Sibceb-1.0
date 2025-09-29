package com.talentup.talentup.services;

import com.talentup.talentup.dtos.contratacao.ContratacaoRequestDTO;
import com.talentup.talentup.dtos.contratacao.ContratacaoResponseDTO;
import com.talentup.talentup.models.Contratacao;
import com.talentup.talentup.models.FaseFinal;
import com.talentup.talentup.models.Inscricao;
import com.talentup.talentup.models.StatusInscricao;
import com.talentup.talentup.models.vagas.Vaga;
import com.talentup.talentup.repositories.ContratacaoRepository;
import com.talentup.talentup.repositories.FaseFinalRepository;
import com.talentup.talentup.repositories.InscricaoRepository;
import com.talentup.talentup.repositories.VagaRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ContratacaoService {

    @Autowired
    private ContratacaoRepository contratacaoRepository;

    @Autowired
    private FaseFinalRepository faseFinalRepository;

    @Autowired
    private InscricaoRepository inscricaoRepository;

    @Autowired
    private VagaRepository vagaRepository;

    public List<ContratacaoResponseDTO> listarPorVaga(Long vagaId) {
        List<Contratacao> contratacoes = contratacaoRepository.findAllByVagaId(vagaId);

        return contratacoes.stream()
                .map(this::toResponseDTO)
                .collect(Collectors.toList());
    }

    @Transactional
    public Contratacao contratarCandidato(ContratacaoRequestDTO dto) {
        System.out.println(dto);

        FaseFinal faseFinal = faseFinalRepository.findById(dto.getFaseFinalId())
                .orElseThrow(() -> new RuntimeException("Fase final não encontrada"));

        Inscricao inscricao = inscricaoRepository.findById(dto.getInscricaoId())
                .orElseThrow(() -> new RuntimeException("Inscrição não encontrada"));

        // Validação: inscrição precisa ser da vaga associada à fase final
        if (!inscricao.getVaga().getId().equals(faseFinal.getVaga().getId())) {
            throw new RuntimeException("A inscrição não pertence à vaga da fase final.");
        }

        // Atualiza status da inscrição para CONTRATADO
        inscricao.setStatus(StatusInscricao.CONTRATADO);
        inscricaoRepository.save(inscricao);

        Contratacao contratacao = new Contratacao();
        contratacao.setFaseFinal(faseFinal);
        contratacao.setInscricao(inscricao);
        contratacao.setVaga(faseFinal.getVaga()); // ✅ usa a vaga da fase final
        contratacao.setCandidato(inscricao.getCandidato());
        contratacao.setDataContratacao(LocalDateTime.now());
        contratacao.setAtivo(true);

        return contratacaoRepository.save(contratacao);
    }

    @Transactional
    public void finalizarContrato(Long contratacaoId) {
        Contratacao contratacao = contratacaoRepository.findById(contratacaoId)
                .orElseThrow(() -> new RuntimeException("Contratação não encontrada."));

        // Atualiza a inscrição para FIM_CONTRATO
        Inscricao inscricao = contratacao.getInscricao();
        inscricao.setStatus(StatusInscricao.FIM_CONTRATO);
        inscricaoRepository.save(inscricao);

        // Remove a contratação do banco
        contratacaoRepository.delete(contratacao);
    }

    public List<ContratacaoResponseDTO> listarContratacoesPorEmpresa(Long empresaId) {
        return contratacaoRepository.findByAtivoTrueAndVagaEmpresaId(empresaId)
                .stream()
                .map(this::toResponseDTO)
                .collect(Collectors.toList());
    }

    // Novo método para converter entidade Contratacao em ContratacaoResponseDTO
    private ContratacaoResponseDTO toResponseDTO(Contratacao contratacao) {
        ContratacaoResponseDTO dto = new ContratacaoResponseDTO();

        // Dados da contratação
        dto.setContratacaoId(contratacao.getId());
        dto.setDataContratacao(contratacao.getDataContratacao());
        dto.setAtivo(contratacao.isAtivo());

        // Dados do candidato
        var candidato = contratacao.getCandidato();
        dto.setCandidatoId(candidato.getId());
        dto.setCpfCandidato(candidato.getCpf());
        dto.setNomeCandidato(candidato.getNomeCompleto());
        dto.setCursoCandidato(candidato.getCursoArea());
        dto.setEmailCandidato(candidato.getEmail());
        dto.setTelefoneCandidato(candidato.getTelefone());
        dto.setRuaCandidato(candidato.getRua());
        dto.setNumeroCandidato(candidato.getNumero());
        dto.setBairroCandidato(candidato.getBairro());
        dto.setComplementoCandidato(candidato.getComplemento());
        dto.setCidadeCandidato(candidato.getCidade());
        dto.setCepCandidato(candidato.getCep());
        dto.setEstadoCandidato(candidato.getEstado());
        dto.setCurriculoCandidato(candidato.getCurriculo());
        dto.setInstituicaoCandidato(candidato.getInstituicao());
        dto.setMatriculaCandidato(candidato.getMatricula());
        dto.setFotoCandidato(candidato.getFoto());

        // Dados da vaga
        var vaga = contratacao.getVaga();
        dto.setVagaId(vaga.getId());
        dto.setTituloVaga(vaga.getTitulo());
        dto.setDepartamentoVaga(vaga.getDepartamento() != null ? vaga.getDepartamento().toString() : null);
        dto.setTipoVaga(vaga.getTipoVaga() != null ? vaga.getTipoVaga().toString() : null);
        dto.setRemuneracao(vaga.getRemuneracao());
        dto.setBeneficios(vaga.getBeneficios());
        dto.setModalidadeVaga(vaga.getModalidadeVaga() != null ? vaga.getModalidadeVaga().toString() : null);
        dto.setNomeEmpresa(vaga.getEmpresa().getNomeEmpresarial());

        return dto;
    }
}
