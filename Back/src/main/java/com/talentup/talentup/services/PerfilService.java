package com.talentup.talentup.services;

import com.talentup.talentup.dtos.candidato.CandidatoResponseDTO;
import com.talentup.talentup.dtos.empresa.EmpresaResponseDTO;
import com.talentup.talentup.dtos.usuario.AtualizarSenhaRequest;
import com.talentup.talentup.models.TipoUsuario;
import com.talentup.talentup.models.Usuario;
import com.talentup.talentup.repositories.UsuarioRepository;
import lombok.RequiredArgsConstructor;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.UUID;
import java.io.IOException;
import java.lang.reflect.Field;
import java.util.Map;
import java.util.Set;

@Service
@RequiredArgsConstructor
public class PerfilService {

    private final UsuarioAutenticadoService usuarioAutenticadoService;
    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;

    private static final Set<String> CAMPOS_PROIBIDOS = Set.of("id", "senha", "cpf", "email");

    public Object getPerfil() {
        Usuario usuario = usuarioAutenticadoService.getUsuarioLogado();
        if (usuario == null) {
            throw new RuntimeException("Usuário não autenticado");
        }

        if (usuario.getRole() == TipoUsuario.CANDIDATO && usuario.getCandidato() != null) {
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
        } else if (usuario.getRole() == TipoUsuario.EMPRESA && usuario.getEmpresa() != null) {
            var e = usuario.getEmpresa();
            var dto = new EmpresaResponseDTO();
            dto.setId(e.getId());
            dto.setNomeEmpresarial(e.getNomeEmpresarial());
            dto.setFantasia(e.getFantasia());
            dto.setDescricao(e.getDescricao());
            dto.setSetorAtuacao(e.getSetorAtuacao());
            dto.setTelefone(e.getTelefone());
            dto.setEmail(e.getEmail());
            dto.setRua(e.getRua());
            dto.setNumero(e.getNumero());
            dto.setBairro(e.getBairro());
            dto.setComplemento(e.getComplemento());
            dto.setCidade(e.getCidade());
            dto.setCep(e.getCep());
            dto.setEstado(e.getEstado());
            dto.setLogo(e.getLogo());
            return dto;
        }

        throw new RuntimeException("Perfil não encontrado");
    }


    public Usuario atualizarPerfil(Map<String, Object> updates) throws Exception {
        Usuario usuario = usuarioAutenticadoService.getUsuarioLogado();
        if (usuario == null) {
            throw new RuntimeException("Usuário não autenticado");
        }

        Object entidade = null;
        if (usuario.getRole() == TipoUsuario.CANDIDATO && usuario.getCandidato() != null) {
            entidade = usuario.getCandidato();
        } else if (usuario.getRole() == TipoUsuario.EMPRESA && usuario.getEmpresa() != null) {
            entidade = usuario.getEmpresa();
        }

        if (entidade == null) {
            throw new RuntimeException("Perfil não encontrado");
        }

        atualizarCamposEntidade(entidade, updates);

        return usuarioRepository.save(usuario);
    }

    public void atualizarFotoPerfil(MultipartFile arquivo) throws IOException {
        Usuario usuario = usuarioAutenticadoService.getUsuarioLogado();
        if (usuario == null) {
            throw new RuntimeException("Usuário não autenticado");
        }

        if (arquivo == null || arquivo.isEmpty()) {
            throw new RuntimeException("Arquivo não enviado");
        }

        String filename = UUID.randomUUID() + "_" + arquivo.getOriginalFilename();
        String pasta = "uploads/imagens/";
        Path path = Paths.get(pasta + filename);

        Files.createDirectories(path.getParent());
        Files.copy(arquivo.getInputStream(), path, StandardCopyOption.REPLACE_EXISTING);

        String url = "/imagens/" + filename;

        if (usuario.getRole() == TipoUsuario.CANDIDATO && usuario.getCandidato() != null) {
            usuario.getCandidato().setFoto(url);
        } else if (usuario.getRole() == TipoUsuario.EMPRESA && usuario.getEmpresa() != null) {
            usuario.getEmpresa().setLogo(url);
        } else {
            throw new RuntimeException("Perfil inválido para upload de foto");
        }

        usuarioRepository.save(usuario);
    }

    private void atualizarCamposEntidade(Object entidade, Map<String, Object> updates) {
        Class<?> clazz = entidade.getClass();

        for (Map.Entry<String, Object> entry : updates.entrySet()) {
            String fieldName = entry.getKey();

            if (CAMPOS_PROIBIDOS.contains(fieldName)) {
                System.out.println("Tentativa de atualizar campo proibido: " + fieldName);
                continue;
            }

            try {
                Field field = clazz.getDeclaredField(fieldName);
                field.setAccessible(true);

                Object value = entry.getValue();

                if (field.getType().equals(Integer.class) || field.getType().equals(int.class)) {
                    if (value != null && !value.toString().isBlank()) {
                        field.set(entidade, Integer.parseInt(value.toString()));
                    }
                } else {
                    field.set(entidade, value);
                }
            } catch (NoSuchFieldException e) {
                System.out.println("Campo não encontrado: " + fieldName);
            } catch (Exception e) {
                System.out.println("Erro ao atualizar campo " + fieldName + ": " + e.getMessage());
            }
        }
    }

    public void atualizarSenha(AtualizarSenhaRequest request) {
        Usuario usuario = usuarioAutenticadoService.getUsuarioLogado();
        if (usuario == null) {
            throw new RuntimeException("Usuário não autenticado");
        }

        if (!passwordEncoder.matches(request.getSenhaAtual(), usuario.getSenha())) {
            throw new RuntimeException("Senha atual incorreta.");
        }

        if (request.getNovaSenha() == null || request.getNovaSenha().length() < 6) {
            throw new RuntimeException("Nova senha deve ter pelo menos 6 caracteres.");
        }

        usuario.setSenha(passwordEncoder.encode(request.getNovaSenha()));
        usuarioRepository.save(usuario);
    }
}
