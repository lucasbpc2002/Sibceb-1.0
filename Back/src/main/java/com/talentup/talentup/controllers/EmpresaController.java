package com.talentup.talentup.controllers;

import com.talentup.talentup.dtos.empresa.EmpresaRequestDTO;
import com.talentup.talentup.dtos.empresa.EmpresaResponseDTO;
import com.talentup.talentup.services.EmpresaService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/empresas")
public class EmpresaController {

    private final EmpresaService empresaService;

    public EmpresaController(EmpresaService empresaService) {
        this.empresaService = empresaService;
    }

    @GetMapping
    public List<EmpresaResponseDTO> listarEmpresas() {
        return empresaService.listarEmpresas();
    }

    @PostMapping
    public ResponseEntity<?> criarEmpresa(@RequestBody EmpresaRequestDTO dto) {
        return empresaService.criarEmpresa(dto);
    }
    @GetMapping("/{id}")
    public ResponseEntity<?> buscarEmpresaPorId(@PathVariable Long id) {
        return empresaService.buscarEmpresaPorId(id);
    }
}
