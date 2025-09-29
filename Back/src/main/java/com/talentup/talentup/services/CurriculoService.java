package com.talentup.talentup.services;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.UUID;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.talentup.talentup.dtos.candidato.CandidatoResponseDTO;
import com.talentup.talentup.models.TipoUsuario;
import com.talentup.talentup.models.Usuario;
import com.talentup.talentup.repositories.UsuarioRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CurriculoService {

    private final UsuarioAutenticadoService usuarioAutenticadoService;
    private final UsuarioRepository usuarioRepository;
     
    public void atualizarCurriculo(MultipartFile arquivo) throws IOException {
    Usuario usuario = usuarioAutenticadoService.getUsuarioLogado();
    if (usuario == null) {
        throw new RuntimeException("Usuário não autenticado");
    }

    if (arquivo == null || arquivo.isEmpty()) {
        throw new RuntimeException("Arquivo não enviado");
    }

    if (!arquivo.getContentType().equals("application/pdf")) {
        throw new RuntimeException("Arquivo inválido. Envie um PDF.");
    }

    String filename = UUID.randomUUID() + "_" + arquivo.getOriginalFilename();
    String pasta = "uploads/curriculos/";
    Path path = Paths.get(pasta + filename);

    Files.createDirectories(path.getParent());
    Files.copy(arquivo.getInputStream(), path, StandardCopyOption.REPLACE_EXISTING);

    String url = "/curriculos/" + filename;

    if (usuario.getRole() == TipoUsuario.CANDIDATO && usuario.getCandidato() != null) {
        usuario.getCandidato().setCurriculo(url);
    } else {
        throw new RuntimeException("Perfil inválido para upload de currículo");
    }

    usuarioRepository.save(usuario);

}

public Object getCurriculo() {
        Usuario usuario = usuarioAutenticadoService.getUsuarioLogado();
        if (usuario == null) {
            throw new RuntimeException("Usuário não autenticado");
        }

        if (usuario.getCandidato() != null) {
            var c = usuario.getCandidato();
            var dto = new CandidatoResponseDTO();
            dto.setId(c.getId());
            dto.setNomeCompleto(c.getNomeCompleto());
            dto.setNomePreferencia(c.getNomePreferencia());
            dto.setCpf(c.getCpf());
            dto.setTelefone(c.getTelefone());
            dto.setEmail(c.getEmail());
            dto.setCursoArea(c.getCursoArea());
            dto.setRua(c.getRua());
            dto.setNumero(c.getNumero());
            dto.setBairro(c.getBairro());
            dto.setComplemento(c.getComplemento());
            dto.setCidade(c.getCidade());
            dto.setCep(c.getCep());
            dto.setEstado(c.getEstado());
            dto.setCurriculo(c.getCurriculo());
            dto.setStatus(c.getStatus());
            dto.setInstituicao(c.getInstituicao());
            dto.setMatricula(c.getMatricula());
            dto.setFoto(c.getFoto());
            return dto;
        }

        throw new RuntimeException("Curriculo não encontrado");
    }
}
