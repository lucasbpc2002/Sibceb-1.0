package com.talentup.talentup.models.vagas;

public enum TipoVaga {
    REMOTO("REMOTO"),
    PRESENCIAL("PRESENCIAL"),
    SEMIPRESENCIAL("SEMI PRESENCIAL");

    private String status;

    TipoVaga(String status){
        this.status = status;
    }

    public String getStatus(){
        return status;
    }
}