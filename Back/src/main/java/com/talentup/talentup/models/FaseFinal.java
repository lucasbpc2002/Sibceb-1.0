package com.talentup.talentup.models;

import com.talentup.talentup.models.vagas.Vaga;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class FaseFinal {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String titulo;
    @Column(length = 1000)
    private String descricao;
    private LocalDateTime dataInicio;
    private LocalDateTime dataFim;
    private String local;
    @Column(length = 1000)
    private String obs;

    @ManyToOne
    @JoinColumn(name = "vaga_id", nullable = false)
    private Vaga vaga;

    @ManyToMany
    @JoinTable(
        name = "fasefinal_inscricoes",
        joinColumns = @JoinColumn(name = "fasefinal_id"),
        inverseJoinColumns = @JoinColumn(name = "inscricao_id")
    )
    private List<Inscricao> inscricoesSelecionadas;
}
