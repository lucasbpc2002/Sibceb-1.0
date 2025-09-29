package com.talentup.talentup.models.vagas;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

import com.talentup.talentup.models.Empresa;
import com.talentup.talentup.models.Inscricao;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Vaga {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String titulo;

    @Column(length = 1000)
    private String descricao;

    @Enumerated(EnumType.STRING)
    private departamento departamento;

    @Enumerated(EnumType.STRING)
    private TipoVaga tipoVaga;

    @ElementCollection
    private List<String> fasesSelecao;

    private float remuneracao;
    private String beneficios;
    private LocalDateTime dataInicioInscricao;
    private LocalDateTime dataFinalInscricao;

    @Enumerated(EnumType.STRING)
    private StatusVaga status;    

    @Enumerated(EnumType.STRING)
    private ModalidadeVaga modalidadeVaga;
    
    @ManyToOne
    @JoinColumn(name = "empresa_id", nullable = false)
    private Empresa empresa;

    @OneToMany(mappedBy = "vaga", cascade = CascadeType.ALL)
    private List<Inscricao> inscricoes;
}

