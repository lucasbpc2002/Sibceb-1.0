package com.talentup.talentup.dtos.inscricao;

import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

import com.talentup.talentup.dtos.candidato.CandidatoResponseDTO;
import com.talentup.talentup.dtos.vaga.VagaResponseDTO;

@Data
public class InscricaoResponseDTO {
    private Long id;
    private VagaResponseDTO vaga;
    private CandidatoResponseDTO candidato;
    private String status;
    private LocalDateTime dataInscricao;
    private List<Long> entrevistaIds;
}