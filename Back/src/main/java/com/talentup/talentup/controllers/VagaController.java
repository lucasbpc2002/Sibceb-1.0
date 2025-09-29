package com.talentup.talentup.controllers;

import com.talentup.talentup.dtos.inscricao.InscricaoResponseDTO;
import com.talentup.talentup.dtos.vaga.VagaRequestDTO;
import com.talentup.talentup.dtos.vaga.VagaResponseDTO;
import com.talentup.talentup.models.Empresa;
import com.talentup.talentup.models.vagas.Vaga;
import com.talentup.talentup.models.vagas.StatusVaga;
import com.talentup.talentup.repositories.EmpresaRepository;
import com.talentup.talentup.repositories.VagaRepository;
import com.talentup.talentup.services.InscricaoService;
import com.talentup.talentup.services.VagaService;
import com.talentup.talentup.models.vagas.departamento;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/vagas")
public class VagaController {

    @Autowired
    private VagaRepository vagaRepository;

    @Autowired
    private EmpresaRepository empresaRepository;

    @Autowired
    private InscricaoService inscricaoService;

    @Autowired
    private VagaService vagaService;

    @GetMapping
    public List<VagaResponseDTO> listarVagas() {
        return vagaRepository.findAll()
                .stream()
                .map(vagaService::toResponseDTO)
                .collect(Collectors.toList());
    }

    @GetMapping("/disponiveis")
    public List<VagaResponseDTO> listarVagasDisponiveis(@AuthenticationPrincipal Jwt jwt) {
        Long candidatoId = jwt.getClaim("idCandidato");
        LocalDateTime agora = LocalDateTime.now();
        return vagaRepository.findVagasDisponiveisParaCandidato(candidatoId, agora)
                .stream()
                .map(vagaService::toResponseDTO)
                .collect(Collectors.toList());
    }

    @PostMapping
    public ResponseEntity<?> criarVaga(@RequestBody VagaRequestDTO dto, @AuthenticationPrincipal Jwt jwt) {
        Empresa empresa = empresaRepository.findById(dto.getEmpresaId()).orElse(null);
        if (empresa == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Empresa não encontrada.");
        }

        dto.setStatus(StatusVaga.ABERTA);
        Vaga vaga = toEntity(dto, empresa);
        Vaga salva = vagaRepository.save(vaga);
        return ResponseEntity.status(HttpStatus.CREATED).body(vagaService.toResponseDTO(salva));
    }

    @GetMapping("/empresa/{empresaId}")
    public ResponseEntity<?> listarVagasPorEmpresa(@PathVariable Long empresaId) {
        List<Vaga> vagas = vagaRepository.findByEmpresaId(empresaId);

        if (vagas.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Nenhuma vaga encontrada para essa empresa.");
        }

        List<VagaResponseDTO> response = vagas.stream()
                .map(vagaService::toResponseDTO)
                .collect(Collectors.toList());

        return ResponseEntity.ok(response);
    }

    @GetMapping("/aleatorias")
    public List<VagaResponseDTO> listarVagasAleatoriasAbertas() {
        return vagaRepository.find8RandomVagasAbertas()
                .stream()
                .map(vagaService::toResponseDTO)
                .collect(Collectors.toList());
    }

    @GetMapping("/{vagaId}/candidatos")
    public ResponseEntity<List<InscricaoResponseDTO>> listarCandidatosPorVaga(@PathVariable Long vagaId) {
        List<InscricaoResponseDTO> candidatos = inscricaoService.listarPorVaga(vagaId);
        return ResponseEntity.ok(candidatos);
    }

    @GetMapping("/{vagaId}")
    public ResponseEntity<VagaResponseDTO> buscarVagaPorId(@PathVariable Long vagaId) {
        VagaResponseDTO dto = vagaService.buscarVagaPorId(vagaId);
        if (dto == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
        return ResponseEntity.ok(dto);
    }

    @GetMapping("/departamento/{dep}")
    public ResponseEntity<?> listarPorDepartamento(@PathVariable String dep, @AuthenticationPrincipal Jwt jwt) {
        try {
            Long candidatoId = jwt.getClaim("idCandidato");
            LocalDateTime agora = LocalDateTime.now();

            if (dep == null || dep.trim().isEmpty() || dep.equalsIgnoreCase("todas")) {
                List<VagaResponseDTO> vagas = vagaRepository.findVagasDisponiveisParaCandidato(candidatoId, agora)
                        .stream()
                        .map(vagaService::toResponseDTO)
                        .collect(Collectors.toList());
                return ResponseEntity.ok(vagas);
            }

            departamento depEnum = departamento.valueOf(dep.toUpperCase());
            List<VagaResponseDTO> vagas = vagaRepository.findByDepartamentoDisponiveisParaCandidato(depEnum, candidatoId, agora)
                    .stream()
                    .map(vagaService::toResponseDTO)
                    .collect(Collectors.toList());

            return ResponseEntity.ok(vagas);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body("Departamento inválido: " + dep);
        }
    }

    @GetMapping("/todas-abertas")
    public List<VagaResponseDTO> listarTodasVagasAbertas() {
        List<Vaga> vagasAbertas = vagaRepository.findByStatus(StatusVaga.ABERTA);
        return vagasAbertas.stream()
                .map(vagaService::toResponseDTO)
                .collect(Collectors.toList());
    }

    @PutMapping("/{vagaId}/encerrar")
    public ResponseEntity<?> encerrarVaga(@PathVariable Long vagaId) {
        Optional<Vaga> vagaOpt = vagaRepository.findById(vagaId);
        if (vagaOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Vaga não encontrada.");
        }

        Vaga vaga = vagaOpt.get();
        vaga.setStatus(StatusVaga.ENCERRADA);
        vagaRepository.save(vaga);

        inscricaoService.reprovarCandidatosNaoContratados(vaga);

        return ResponseEntity.ok("Vaga encerrada com sucesso e candidatos não contratados foram reprovados.");
    }

    private Vaga toEntity(VagaRequestDTO dto, Empresa empresa) {
        Vaga v = new Vaga();
        v.setTitulo(dto.getTitulo());
        v.setDescricao(dto.getDescricao());
        v.setDepartamento(dto.getDepartamento());
        v.setTipoVaga(dto.getTipoVaga());
        v.setModalidadeVaga(dto.getModalidadeVaga());
        v.setStatus(dto.getStatus());
        v.setFasesSelecao(dto.getFasesSelecao());
        v.setRemuneracao(dto.getRemuneracao());
        v.setBeneficios(dto.getBeneficios());
        v.setDataInicioInscricao(dto.getDataInicioInscricao());
        v.setDataFinalInscricao(dto.getDataFinalInscricao());
        v.setEmpresa(empresa);
        return v;
    }
}
