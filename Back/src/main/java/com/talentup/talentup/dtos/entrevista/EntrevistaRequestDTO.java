package com.talentup.talentup.dtos.entrevista;

import java.time.LocalDateTime;

public record EntrevistaRequestDTO(
    Long inscricaoId,
    LocalDateTime dataHora,
    String tipoEntrevista,
    String local,
    String observacoes
) {}
