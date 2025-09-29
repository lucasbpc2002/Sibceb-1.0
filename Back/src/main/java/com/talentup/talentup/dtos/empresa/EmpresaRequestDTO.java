package com.talentup.talentup.dtos.empresa;

import lombok.Data;

@Data
public class EmpresaRequestDTO {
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
}
