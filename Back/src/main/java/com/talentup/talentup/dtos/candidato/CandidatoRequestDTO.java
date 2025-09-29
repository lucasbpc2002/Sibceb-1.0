package com.talentup.talentup.dtos.candidato;

import lombok.Data;

@Data
public class CandidatoRequestDTO {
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
}