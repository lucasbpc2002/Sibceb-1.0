package com.talentup.talentup.models.vagas;

public enum StatusVaga {
    ABERTA("ABERTA"),
    ENCERRADA("ENCERRADA");

    private String status;

    StatusVaga(String status){
        this.status = status;
    }

    public String getStatus(){
        return status;
    }
}