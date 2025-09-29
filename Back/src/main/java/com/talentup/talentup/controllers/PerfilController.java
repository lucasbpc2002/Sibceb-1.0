package com.talentup.talentup.controllers;

import com.talentup.talentup.services.PerfilService;
import com.talentup.talentup.dtos.usuario.AtualizarSenhaRequest;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/perfil")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
@Slf4j
public class PerfilController {

    private final PerfilService perfilService;

    @GetMapping
    public ResponseEntity<?> getPerfil() {
        try {
            Object dto = perfilService.getPerfil();
            return ResponseEntity.ok(dto);
        } catch (RuntimeException ex) {
            return ResponseEntity.status(401).body(ex.getMessage());
        } catch (Exception ex) {
            log.error("Erro ao buscar perfil", ex);
            return ResponseEntity.status(500).body("Erro interno ao buscar perfil");
        }
    }

    @PatchMapping
    public ResponseEntity<?> atualizarPerfil(@RequestBody Map<String, Object> updates) {
        try {
            perfilService.atualizarPerfil(updates);
            return ResponseEntity.ok("Perfil atualizado com sucesso");
        } catch (RuntimeException ex) {
            return ResponseEntity.status(401).body(ex.getMessage());
        } catch (Exception ex) {
            ex.printStackTrace();
            return ResponseEntity.status(500).body("Erro interno ao atualizar perfil");
        }
    }

    @PostMapping("/foto")
    public ResponseEntity<?> uploadFoto(@RequestParam("arquivo") MultipartFile arquivo) {
        try {
            perfilService.atualizarFotoPerfil(arquivo);
            return ResponseEntity.ok("Foto atualizada com sucesso");
        } catch (RuntimeException ex) {
            ex.printStackTrace();
            return ResponseEntity.status(401).body(ex.getMessage());
        } catch (Exception ex) {
            ex.printStackTrace();
            return ResponseEntity.status(500).body("Erro interno ao atualizar foto");
        }
    }    

    @PatchMapping("/senha")
    public ResponseEntity<?> atualizarSenha(@RequestBody AtualizarSenhaRequest request) {
        try {
            perfilService.atualizarSenha(request);
            return ResponseEntity.ok("Senha atualizada com sucesso");
        } catch (RuntimeException ex) {
            return ResponseEntity.status(400).body(ex.getMessage());
        } catch (Exception ex) {
            ex.printStackTrace();
            return ResponseEntity.status(500).body("Erro interno ao atualizar senha");
        }
    }
}
