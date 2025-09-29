package com.talentup.talentup.dtos.usuario;

import lombok.Data;

@Data
public class AtualizarSenhaRequest {
    private String senhaAtual;
    private String novaSenha;
}