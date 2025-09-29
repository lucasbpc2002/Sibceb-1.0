package com.talentup.talentup.models;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;

import com.talentup.talentup.models.vagas.Vaga;

@Entity
@Data
public class Contratacao {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "fasefinal_id", nullable = false)
    private FaseFinal faseFinal;

    @OneToOne
    @JoinColumn(name = "inscricao_id", nullable = false)
    private Inscricao inscricao;

    @ManyToOne
    @JoinColumn(name = "vaga_id", nullable = false)
    private Vaga vaga;

    @ManyToOne
    @JoinColumn(name = "usuario_id", nullable = false)
    private Candidato candidato;

    private LocalDateTime dataContratacao;

    private boolean ativo = true;
}
