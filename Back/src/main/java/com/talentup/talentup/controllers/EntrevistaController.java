package com.talentup.talentup.controllers;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.talentup.talentup.dtos.entrevista.EntrevistaNaoConcluidasResponseDTO;
import com.talentup.talentup.dtos.entrevista.EntrevistaRequestDTO;
import com.talentup.talentup.dtos.entrevista.EntrevistaResponseDTO;
import com.talentup.talentup.models.Entrevista;
import com.talentup.talentup.repositories.EntrevistaRepository;
import com.talentup.talentup.services.EntrevistaService;

@RestController
@RequestMapping("/entrevista")
@CrossOrigin(origins = "*")
public class EntrevistaController {

    private final EntrevistaService service;

    private final EntrevistaRepository entrevistaRepository;

    public EntrevistaController(EntrevistaService service, EntrevistaRepository entrevistaRepository) {
        this.service = service;
        this.entrevistaRepository = entrevistaRepository;
    }

    @PostMapping
    public ResponseEntity<EntrevistaResponseDTO> cadastrar(@RequestBody EntrevistaRequestDTO dto) {
        Entrevista novaEntrevista = service.cadastrarEntrevista(dto);

        EntrevistaResponseDTO response = new EntrevistaResponseDTO(
            novaEntrevista.getId(),
            novaEntrevista.getInscricao().getId(),
            novaEntrevista.getDataHora(),
            novaEntrevista.getTipoEntrevista(),
            novaEntrevista.getLocal(),
            novaEntrevista.getObservacoes()
        );

        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{idEntrevista}")
    public ResponseEntity<Void> cancelar(@PathVariable Long idEntrevista) {
        service.cancelarEntrevista(idEntrevista);
        return ResponseEntity.noContent().build();
    }
    @GetMapping("/vaga/{vagaId}")
    public List<EntrevistaResponseDTO> listarEntrevistasPorVaga(@PathVariable Long vagaId) {
        
        List<Entrevista> entrevistas = entrevistaRepository.findByVagaId(vagaId);

        return entrevistas.stream()
            .map(e -> new EntrevistaResponseDTO(
                e.getId(),
                e.getInscricao().getId(),
                e.getDataHora(),
                e.getTipoEntrevista(),
                e.getLocal(),
                e.getObservacoes()
            ))
        .toList();
    }

    @GetMapping("/inscricao/{inscricaoId}")
    public List<EntrevistaResponseDTO> listarPorInscricao(@PathVariable Long inscricaoId) {
        List<Entrevista> entrevistas = service.listarPorInscricao(inscricaoId);

        return entrevistas.stream()
                .map(e -> new EntrevistaResponseDTO(
                        e.getId(),
                        e.getInscricao().getId(),
                        e.getDataHora(),
                        e.getTipoEntrevista(),
                        e.getLocal(),
                        e.getObservacoes()
                ))
                .toList();
    }

    @GetMapping("/nao-concluidas")
    public ResponseEntity<List<EntrevistaNaoConcluidasResponseDTO>> listarTodasNaoConcluidasOrdenadas() {
        List<Entrevista> entrevistas = service.listarTodasNaoConcluidasOrdenadas();

        List<EntrevistaNaoConcluidasResponseDTO> response = entrevistas.stream()
            .map(e -> new EntrevistaNaoConcluidasResponseDTO(
                e.getId(),
                e.getInscricao().getVaga().getId(),
                e.getInscricao().getCandidato().getNomeCompleto(),
                e.getDataHora(),
                e.getTipoEntrevista(),
                e.getLocal(),
                e.getObservacoes()
            ))
            .toList();

        return ResponseEntity.ok(response);
    }

}
