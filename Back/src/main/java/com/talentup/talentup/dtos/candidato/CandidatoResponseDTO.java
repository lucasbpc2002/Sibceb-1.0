package com.talentup.talentup.dtos.candidato;

import com.talentup.talentup.models.Candidato;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class CandidatoResponseDTO {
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

    private Long inscricaoId;

    public CandidatoResponseDTO(Candidato candidato, Long inscricaoId) {
        this.id = candidato.getId();
        this.nomeCompleto = candidato.getNomeCompleto();
        this.nomePreferencia = candidato.getNomePreferencia();
        this.cpf = candidato.getCpf();
        this.telefone = candidato.getTelefone();
        this.email = candidato.getEmail();
        this.cursoArea = candidato.getCursoArea();
        this.rua = candidato.getRua();
        this.numero = candidato.getNumero();
        this.bairro = candidato.getBairro();
        this.complemento = candidato.getComplemento();
        this.cidade = candidato.getCidade();
        this.cep = candidato.getCep();
        this.estado = candidato.getEstado();
        this.curriculo = candidato.getCurriculo();
        this.status = candidato.getStatus();
        this.instituicao = candidato.getInstituicao();
        this.matricula = candidato.getMatricula();
        this.foto = candidato.getFoto();
        this.inscricaoId = inscricaoId;
    }

}
