package com.talentup.talentup.services;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class CnpjService {

    private final RestTemplate restTemplate;

    public CnpjService(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }

    public String consultarCnpj(String cnpj) {
        String url = "https://www.receitaws.com.br/v1/cnpj/" + cnpj;
        try {
            String response = restTemplate.getForObject(url, String.class);
            return response;
        } catch (Exception e) {
            return null;
        }
    }
}
