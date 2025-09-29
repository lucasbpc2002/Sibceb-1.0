package com.talentup.talentup.services;

import com.talentup.talentup.models.Usuario;
import com.talentup.talentup.repositories.UsuarioRepository;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

@Service
public class UsuarioAutenticadoService {

    private final UsuarioRepository usuarioRepository;

    public UsuarioAutenticadoService(UsuarioRepository usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    public Usuario getUsuarioLogado() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || !(auth.getPrincipal() instanceof Jwt)) {
            return null;
        }

        Jwt jwt = (Jwt) auth.getPrincipal();
        Long userId = jwt.getClaim("id");

        return usuarioRepository.findById(userId).orElse(null);
    }
}
