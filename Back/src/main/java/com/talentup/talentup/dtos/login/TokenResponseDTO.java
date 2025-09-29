package com.talentup.talentup.dtos.login;

public class TokenResponseDTO {

    private String token;

    public TokenResponseDTO(String token) {
        this.token = token;
    }

    // Getter
    public String getToken() {
        return token;
    }

    // Setter
    public void setToken(String token) {
        this.token = token;
    }
}
