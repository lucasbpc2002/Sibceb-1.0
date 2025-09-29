package com.talentup.talentup.controllers;

import java.util.List;
import java.util.stream.Collectors;

import com.talentup.talentup.models.StatusInscricao;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.talentup.talentup.dtos.candidato.CandidatoResponseDTO;
import com.talentup.talentup.dtos.faseFinal.FaseFinalDTO;
import com.talentup.talentup.models.FaseFinal;
import com.talentup.talentup.repositories.FaseFinalRepository;
import com.talentup.talentup.services.FaseFinalService;

@RestController
@RequestMapping("/fase-final")
@CrossOrigin(origins = "*")
public class FaseFinalController {

    @Autowired
    private FaseFinalService faseFinalService;

    @Autowired
    private FaseFinalRepository faseFinalRepository;


    @PostMapping
    public ResponseEntity<FaseFinal> criarFaseFinal(@RequestBody FaseFinalDTO dto) {
        System.out.println("DTO recebido: " + dto);
        FaseFinal novaFase = faseFinalService.criarFaseFinal(dto);
        return ResponseEntity.ok(novaFase);
    }

    @GetMapping("/vaga/{vagaId}")
    public ResponseEntity<FaseFinalDTO> getFaseFinalPorVaga(@PathVariable Long vagaId) {
        FaseFinalDTO faseFinal = faseFinalService.buscarPorVagaId(vagaId);
        return ResponseEntity.ok(faseFinal);
    }

    @PutMapping("/{faseFinalId}/selecionar-inscricoes")
    public ResponseEntity<Void> selecionarInscricoesParaFaseFinal(
            @PathVariable Long faseFinalId,
            @RequestBody List<Long> inscricoesIds) {

        faseFinalService.selecionarInscricoes(faseFinalId, inscricoesIds);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/{id}/candidatos")
    public List<CandidatoResponseDTO> listarCandidatosVinculados(@PathVariable Long id) {
        FaseFinal fase = faseFinalRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Fase final não encontrada"));

        return fase.getInscricoesSelecionadas().stream()
                .filter(inscricao -> !StatusInscricao.CONTRATADO.equals(inscricao.getStatus()))
                .map(inscricao -> new CandidatoResponseDTO(inscricao.getCandidato(), inscricao.getId()))
                .collect(Collectors.toList());
    }


}
