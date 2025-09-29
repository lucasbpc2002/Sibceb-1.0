package com.talentup.talentup.dtos.entrevista;

import java.time.LocalDateTime;

public record EntrevistaNaoConcluidasResponseDTO(
    Long id,
    Long vagaId,
    String candidatoNome,
    LocalDateTime dataHora,
    String tipoEntrevista,
    String local,
    String observacoes
) {}

