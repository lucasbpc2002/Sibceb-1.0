package com.talentup.talentup.services;

import com.talentup.talentup.dtos.candidato.CandidatoRequestDTO;
import com.talentup.talentup.dtos.candidato.CandidatoResponseDTO;
import com.talentup.talentup.models.Candidato;
import com.talentup.talentup.models.TipoUsuario;
import com.talentup.talentup.models.Usuario;
import com.talentup.talentup.repositories.CandidatoRepository;
import com.talentup.talentup.repositories.UsuarioRepository;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class CandidatoService {

    private final CandidatoRepository candidatoRepository;
    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;

    public CandidatoService(CandidatoRepository candidatoRepository, UsuarioRepository usuarioRepository, PasswordEncoder passwordEncoder) {
        this.candidatoRepository = candidatoRepository;
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public List<CandidatoResponseDTO> listarCandidatos() {
        return candidatoRepository.findAll().stream()
                .map(this::toResponseDTO)
                .collect(Collectors.toList());
    }

    public CandidatoResponseDTO buscarCandidatoPorId(Long id) {
        Candidato candidato = candidatoRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Candidato não encontrado"));
    
        return toResponseDTO(candidato);
    }
    
    
    public CandidatoResponseDTO criarCandidato(CandidatoRequestDTO dto) {
        if (usuarioRepository.existsByEmail(dto.getEmail())) {
            throw new IllegalArgumentException("E-mail já cadastrado.");
        }

        Candidato candidato = toEntity(dto);
        Candidato salvo = candidatoRepository.save(candidato);

        Usuario usuario = new Usuario();
        usuario.setEmail(salvo.getEmail());
        usuario.setSenha(passwordEncoder.encode(dto.getSenha()));
        usuario.setRole(TipoUsuario.CANDIDATO);
        usuario.setCandidato(salvo);
        usuarioRepository.save(usuario);

        return toResponseDTO(salvo);
    }

    private Candidato toEntity(CandidatoRequestDTO dto) {
        Candidato c = new Candidato();
        c.setNomeCompleto(dto.getNomeCompleto());
        c.setNomePreferencia(dto.getNomePreferencia());
        c.setCpf(dto.getCpf());
        c.setTelefone(dto.getTelefone());
        c.setEmail(dto.getEmail());
        c.setSenha(dto.getSenha());
        c.setCursoArea(dto.getCursoArea());
        c.setRua(dto.getRua());
        c.setNumero(dto.getNumero());
        c.setBairro(dto.getBairro());
        c.setComplemento(dto.getComplemento());
        c.setCidade(dto.getCidade());
        c.setCep(dto.getCep());
        c.setEstado(dto.getEstado());
        c.setCurriculo(dto.getCurriculo());
        c.setStatus(dto.getStatus());
        c.setInstituicao(dto.getInstituicao());
        c.setMatricula(dto.getMatricula());
        c.setFoto(dto.getFoto());
        return c;
    }

    private CandidatoResponseDTO toResponseDTO(Candidato c) {
        CandidatoResponseDTO dto = new CandidatoResponseDTO();
        dto.setId(c.getId());
        dto.setNomeCompleto(c.getNomeCompleto());
        dto.setNomePreferencia(c.getNomePreferencia());
        dto.setCpf(c.getCpf());
        dto.setTelefone(c.getTelefone());
        dto.setEmail(c.getEmail());
        dto.setCursoArea(c.getCursoArea());
        dto.setInstituicao(c.getInstituicao());
        dto.setRua(c.getRua());
        dto.setNumero(c.getNumero());
        dto.setBairro(c.getBairro());
        dto.setCidade(c.getCidade());
        dto.setCurriculo(c.getCurriculo());
        dto.setEstado(c.getEstado());
        dto.setStatus(c.getStatus());
        dto.setFoto(c.getFoto());
        return dto;
    }
}
