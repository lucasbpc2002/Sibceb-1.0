package com.talentup.talentup.services;

import com.talentup.talentup.dtos.empresa.EmpresaRequestDTO;
import com.talentup.talentup.dtos.empresa.EmpresaResponseDTO;
import com.talentup.talentup.models.Empresa;
import com.talentup.talentup.models.TipoUsuario;
import com.talentup.talentup.models.Usuario;
import com.talentup.talentup.repositories.EmpresaRepository;
import com.talentup.talentup.repositories.UsuarioRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class EmpresaService {

    private final EmpresaRepository empresaRepository;
    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;

    public EmpresaService(EmpresaRepository empresaRepository, UsuarioRepository usuarioRepository, PasswordEncoder passwordEncoder) {
        this.empresaRepository = empresaRepository;
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public List<EmpresaResponseDTO> listarEmpresas() {
        return empresaRepository.findAll()
                .stream()
                .map(this::toResponseDTO)
                .collect(Collectors.toList());
    }
    public ResponseEntity<Object> buscarEmpresaPorId(Long id) {
        Empresa empresa = empresaRepository.findById(id).orElse(null);

        if (empresa == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Empresa não encontrada");
        }

        EmpresaResponseDTO dto = toResponseDTO(empresa);
        return ResponseEntity.ok(dto);
    }


    public ResponseEntity<?> criarEmpresa(EmpresaRequestDTO dto) {
        if (usuarioRepository.existsByEmail(dto.getEmail())) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body("E-mail já cadastrado.");
        }


        Empresa empresa = toEntity(dto);
        Empresa salva = empresaRepository.save(empresa);

        Usuario usuario = new Usuario();
        usuario.setEmail(salva.getEmail());
        usuario.setSenha(passwordEncoder.encode(dto.getSenha()));
        usuario.setRole(TipoUsuario.EMPRESA);
        usuario.setEmpresa(salva);
        usuarioRepository.save(usuario);

        return ResponseEntity.status(HttpStatus.CREATED).body(toResponseDTO(salva));
    }

    private Empresa toEntity(EmpresaRequestDTO dto) {
        Empresa e = new Empresa();
        e.setNomeEmpresarial(dto.getNomeEmpresarial());
        e.setFantasia(dto.getFantasia());
        e.setDescricao(dto.getDescricao());
        e.setSetorAtuacao(dto.getSetorAtuacao());
        e.setTelefone(dto.getTelefone());
        e.setEmail(dto.getEmail());
        e.setSenha(dto.getSenha());
        e.setRua(dto.getRua());
        e.setNumero(dto.getNumero());
        e.setBairro(dto.getBairro());
        e.setComplemento(dto.getComplemento());
        e.setCidade(dto.getCidade());
        e.setCep(dto.getCep());
        e.setEstado(dto.getEstado());
        e.setLogo(dto.getLogo());
        return e;
    }

    private EmpresaResponseDTO toResponseDTO(Empresa e) {
        EmpresaResponseDTO dto = new EmpresaResponseDTO();
        dto.setId(e.getId());
        dto.setNomeEmpresarial(e.getNomeEmpresarial());
        dto.setFantasia(e.getFantasia());
        dto.setSetorAtuacao(e.getSetorAtuacao());
        dto.setTelefone(e.getTelefone());
        dto.setEmail(e.getEmail());
        dto.setCidade(e.getCidade());
        dto.setEstado(e.getEstado());
        return dto;
    }
}
