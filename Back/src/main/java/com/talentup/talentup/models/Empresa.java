package com.talentup.talentup.models;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

import com.talentup.talentup.models.vagas.Vaga;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Empresa {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nomeEmpresarial;
    private String fantasia;
    private String descricao;
    private String setorAtuacao;
    private String telefone;
    private String email;
    private String senha;
    private String rua;
    private int numero;
    private String bairro;
    private String complemento;
    private String cidade;
    private String cep;
    private String estado;
    private String logo;

    @OneToMany(mappedBy = "empresa", cascade = CascadeType.ALL)
    private List<Vaga> vagas;
}
