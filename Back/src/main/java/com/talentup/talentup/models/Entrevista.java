package com.talentup.talentup.models;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Entrevista {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private LocalDateTime dataHora;

    @Column(nullable = false)
    private String tipoEntrevista; // presencial ou meet

    @Column(nullable = false)
    private String local;
    @Column(length = 1000)
    private String observacoes;

    @Column(nullable = false)
    private boolean concluida = false;

    @ManyToOne
    @JoinColumn(name = "inscricao_id")
    private Inscricao inscricao;

}
