package com.talentup.talentup.dtos.vaga;

import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

@Data
public class VagaResponseDTO {
    private Long id;
    private String titulo;
    private String descricao;
    private String departamento;
    private float remuneracao;
    private String beneficios;
    private String empresaNome;
    private List<String> fasesSelecao;
    private String status;
    private String modalidadeVaga;
    private String tipoVaga;
    private LocalDateTime dataInicioInscricao;
    private LocalDateTime dataFinalInscricao;

    private String local; // novo campo com endereço formatado
}
