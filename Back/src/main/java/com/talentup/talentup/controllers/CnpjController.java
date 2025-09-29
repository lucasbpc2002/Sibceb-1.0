package com.talentup.talentup.controllers;

import com.talentup.talentup.services.CnpjService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/cnpj")
public class CnpjController {

    private final CnpjService cnpjService;

    public CnpjController(CnpjService cnpjService) {
        this.cnpjService = cnpjService;
    }

    @GetMapping("/{cnpj}")
    public ResponseEntity<?> consultarCnpj(@PathVariable String cnpj) {
        try {
            String cnpjInfo = cnpjService.consultarCnpj(cnpj);
            if (cnpjInfo != null) {
                return ResponseEntity.ok(cnpjInfo);
            } else {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("CNPJ não encontrado ou inválido.");
            }
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Erro ao consultar CNPJ: " + e.getMessage());
        }
    }
}
