package com.talentup.talentup.controllers;

import com.talentup.talentup.dtos.inscricao.InscricaoRequestDTO;
import com.talentup.talentup.dtos.inscricao.InscricaoResponseDTO;
import com.talentup.talentup.models.Inscricao;
import com.talentup.talentup.models.StatusInscricao;
import com.talentup.talentup.repositories.InscricaoRepository;
import com.talentup.talentup.services.InscricaoService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/inscricoes")
@CrossOrigin(origins = "*")
public class InscricaoController {

    @Autowired
    private InscricaoService inscricaoService;
    
    @Autowired
    private InscricaoRepository inscricaoRepository;

    @PostMapping
    public ResponseEntity<InscricaoResponseDTO> inscreverCandidato(@RequestBody InscricaoRequestDTO dto) {
        dto.setStatus(StatusInscricao.PENDENTE);
        dto.setDataInscricao(LocalDateTime.now());
        InscricaoResponseDTO inscricao = inscricaoService.inscrever(dto);
        return ResponseEntity.ok(inscricao);
    }
  
    @GetMapping("/vaga/{vagaId}")
    public ResponseEntity<List<InscricaoResponseDTO>> listarPorVaga(@PathVariable Long vagaId) {
        List<InscricaoResponseDTO> inscricoes = inscricaoService.listarPorVaga(vagaId);
        return ResponseEntity.ok(inscricoes);
    }
    @GetMapping("/{inscricaoId}/candidato")
    public ResponseEntity<?> buscarCandidatoPorInscricao(@PathVariable Long inscricaoId) {
        try {
            var candidatoDTO = inscricaoService.buscarCandidatoPorInscricao(inscricaoId);
            return ResponseEntity.ok(candidatoDTO);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/candidato/{candidatoId}")
    public ResponseEntity<List<InscricaoResponseDTO>> listarPorCandidato(@PathVariable Long candidatoId) {
        List<InscricaoResponseDTO> inscricoes = inscricaoService.listarPorCandidato(candidatoId);
        return ResponseEntity.ok(inscricoes);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> cancelarInscricao(@PathVariable Long id) {
        inscricaoService.cancelarInscricao(id);
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/{id}/recusar")
    public ResponseEntity<?> eliminarInscricao(@PathVariable Long id) {
        Optional<Inscricao> optionalInscricao = inscricaoRepository.findById(id);

        if (optionalInscricao.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        Inscricao inscricao = optionalInscricao.get();
        inscricao.setStatus(StatusInscricao.RECUSADA);
        inscricaoRepository.save(inscricao);

        return ResponseEntity.ok().build();
    }
}
