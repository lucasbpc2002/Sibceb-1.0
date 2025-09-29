package com.talentup.talentup.models;

public enum StatusInscricao {
    PENDENTE("PENDENTE"),
    ENTREVISTA("ENTREVISTA AGENDADA"),
    FASE_FINAL("FASE FINAL"),
    CONTRATADO("CONTRATADO"),
    FIM_CONTRATO("FIM DO CONTRATO"),
    RECUSADA("REPROVADA");

    private final String status;

    StatusInscricao(String status){
        this.status = status;
    }

    public String getStatus(){
        return status;
    }
}