package com.talentup.talentup.dtos.entrevista;

import java.time.LocalDateTime;

public record EntrevistaResponseDTO(
    Long id,
    Long inscricaoId,
    LocalDateTime dataHora,
    String tipoEntrevista,
    String local,
    String observacoes
) {}
