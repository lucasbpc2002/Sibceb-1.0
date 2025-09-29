
package com.talentup.talentup.models;

import java.util.List;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Candidato {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nomeCompleto;
    private String nomePreferencia;
    private String cpf;
    private String telefone;
    private String email;
    private String senha;
    private String cursoArea;
    private String rua;
    private int numero;
    private String bairro;
    private String complemento;
    private String cidade;
    private String cep;
    private String estado;
    private String curriculo;
    private String status;
    private String instituicao;
    private String matricula;
    private String foto;

    @OneToMany(mappedBy = "candidato", cascade = CascadeType.ALL)
    private List<Inscricao> inscricoes;
}

