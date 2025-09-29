package com.talentup.talentup.dtos.contratacao;

import java.time.LocalDateTime;

import lombok.Data;

@Data
public class ContratacaoResponseDTO {
  // Dados da contratação
    private Long contratacaoId;
    private LocalDateTime dataContratacao;
    private Boolean ativo;

    // Dados do candidato
    private Long candidatoId;
    private String cpfCandidato;
    private String nomeCandidato;
    private String cursoCandidato;
    private String emailCandidato;
    private String telefoneCandidato;
    private String ruaCandidato;
    private int numeroCandidato;
    private String bairroCandidato;
    private String complementoCandidato;
    private String cidadeCandidato;
    private String cepCandidato;
    private String estadoCandidato;
    private String curriculoCandidato;
    private String instituicaoCandidato;
    private String matriculaCandidato;
    private String fotoCandidato;

    // Dados da vaga
    private Long vagaId;
    private String tituloVaga;
    private String departamentoVaga;
    private String tipoVaga;
    private Float remuneracao;
    private String beneficios;
    private String modalidadeVaga;
    private String nomeEmpresa;
}