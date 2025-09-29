package com.talentup.talentup.dtos.vaga;

import com.talentup.talentup.models.vagas.departamento;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

import com.talentup.talentup.models.vagas.ModalidadeVaga;
import com.talentup.talentup.models.vagas.StatusVaga;
import com.talentup.talentup.models.vagas.TipoVaga;

@Data
public class VagaRequestDTO {
    private String titulo;
    private String descricao;
    private departamento departamento;
    private List<String> fasesSelecao;
    private float remuneracao;
    private String beneficios;
    private StatusVaga status;
    private ModalidadeVaga modalidadeVaga;
    private TipoVaga tipoVaga;
    private LocalDateTime dataInicioInscricao;
    private LocalDateTime dataFinalInscricao;
    private Long empresaId;
}