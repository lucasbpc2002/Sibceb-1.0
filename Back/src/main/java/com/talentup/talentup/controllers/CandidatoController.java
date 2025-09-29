package com.talentup.talentup.controllers;

import com.talentup.talentup.dtos.candidato.CandidatoRequestDTO;
import com.talentup.talentup.dtos.candidato.CandidatoResponseDTO;
import com.talentup.talentup.services.CandidatoService;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/candidatos")
public class CandidatoController {

    private final CandidatoService candidatoService;

    public CandidatoController(CandidatoService candidatoService) {
        this.candidatoService = candidatoService;
    }

    @GetMapping
    public ResponseEntity<List<CandidatoResponseDTO>> listarCandidatos() {
        List<CandidatoResponseDTO> candidatos = candidatoService.listarCandidatos();
        return ResponseEntity.ok(candidatos);
    }

    @PostMapping
    public ResponseEntity<?> criarCandidato(@RequestBody CandidatoRequestDTO dto) {
        try {
            CandidatoResponseDTO candidatoDTO = candidatoService.criarCandidato(dto);
            return ResponseEntity.status(HttpStatus.CREATED).body(candidatoDTO);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body("E-mail já cadastrado.");
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<CandidatoResponseDTO> buscarCandidatoPorId(@PathVariable Long id) {
        CandidatoResponseDTO candidato = candidatoService.buscarCandidatoPorId(id);
        return ResponseEntity.ok(candidato);
    }

}
