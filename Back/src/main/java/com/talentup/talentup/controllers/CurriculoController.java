package com.talentup.talentup.controllers;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
import com.talentup.talentup.services.CurriculoService;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@RestController
@RequestMapping("/curriculo")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
@Slf4j
public class CurriculoController {

    private final CurriculoService curriculoService;

   @GetMapping
    public ResponseEntity<?> getCurriculo() {
        try {
            Object dto = curriculoService.getCurriculo();
            return ResponseEntity.ok(dto);
        } catch (RuntimeException ex) {
            return ResponseEntity.status(401).body(ex.getMessage());
        } catch (Exception ex) {
            log.error("Erro ao buscar perfil", ex);
            return ResponseEntity.status(500).body("Erro interno ao buscar perfil");
        }
    } 
    
    @PostMapping
    public ResponseEntity<?> uploadCurriculo(@RequestParam("arquivo") MultipartFile arquivo) {
        try {
            curriculoService.atualizarCurriculo(arquivo);
            return ResponseEntity.ok("Currículo enviado com sucesso");
        } catch (RuntimeException ex) {
            return ResponseEntity.status(401).body(ex.getMessage());
        } catch (Exception ex) {
            ex.printStackTrace();
            return ResponseEntity.status(500).body("Erro interno ao enviar currículo");
        }
    }

    
}
