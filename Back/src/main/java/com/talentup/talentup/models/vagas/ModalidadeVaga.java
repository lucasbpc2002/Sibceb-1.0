package com.talentup.talentup.models.vagas;

public enum ModalidadeVaga {
    BOLSA("BOLSA"),
    ESTAGIO("ESTÁGIO");
    
    private String status;
    
    ModalidadeVaga(String status){
        this.status = status;
    }
    
    public String getStatus(){
        return status;
    }
}