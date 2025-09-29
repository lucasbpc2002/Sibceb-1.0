package com.talentup.talentup.dtos.inscricao;

import lombok.Data;

import java.time.LocalDateTime;

import com.talentup.talentup.models.StatusInscricao;

@Data
public class InscricaoRequestDTO {
    private Long vagaId;
    private Long candidatoId;
    private StatusInscricao status;
    private LocalDateTime dataInscricao;
    private boolean isDeleted;
}