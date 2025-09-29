package com.talentup.talentup.models;

public enum TipoUsuario {
    CANDIDATO("CANDIDATO"),
    EMPRESA("EMPRESA");

    private String role;

    TipoUsuario(String role){
        this.role = role;
    }

    public String getRole(){
        return role;
    }
}