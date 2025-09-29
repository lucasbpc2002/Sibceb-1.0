package com.talentup.talentup.controllers;

import com.talentup.talentup.dtos.contratacao.ContratacaoRequestDTO;
import com.talentup.talentup.dtos.contratacao.ContratacaoResponseDTO;
import com.talentup.talentup.models.Contratacao;
import com.talentup.talentup.services.ContratacaoService;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/contratacao")
@CrossOrigin(origins = "*")
public class ContratacaoController {

    @Autowired
    private ContratacaoService contratacaoService;

    @PostMapping
    public ResponseEntity<Contratacao> contratar(@RequestBody ContratacaoRequestDTO dto) {
        Contratacao contratacao = contratacaoService.contratarCandidato(dto);
        return ResponseEntity.ok(contratacao);
    }

    @PostMapping("/finalizar/{id}")
    public ResponseEntity<Void> finalizarContrato(@PathVariable Long id) {
        contratacaoService.finalizarContrato(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/empresa/{empresaId}")
    public ResponseEntity<List<ContratacaoResponseDTO>> listarContratadosPorEmpresa(@PathVariable Long empresaId) {
        List<ContratacaoResponseDTO> contratados = contratacaoService.listarContratacoesPorEmpresa(empresaId);
        return ResponseEntity.ok(contratados);
    }
    @GetMapping("/vaga/{vagaId}")
    public List<ContratacaoResponseDTO> listarPorVaga(@PathVariable Long vagaId) {
        return contratacaoService.listarPorVaga(vagaId);
    }
}
