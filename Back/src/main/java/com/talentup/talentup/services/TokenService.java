package com.talentup.talentup.services;

import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.jwt.*;
import org.springframework.stereotype.Service;

import com.talentup.talentup.models.TipoUsuario;
import com.talentup.talentup.models.Usuario;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.stream.Collectors;

@Service
public class TokenService {

    private final JwtEncoder encoder;
    private final JwtDecoder decoder;

    public TokenService(JwtEncoder encoder, JwtDecoder decoder) {
        this.encoder = encoder;
        this.decoder = decoder;
    }
   
    public String generateToken(Authentication authentication) {
        Instant now = Instant.now();
        
        Usuario usuario = (Usuario) authentication.getPrincipal();

        String nomeExibicao;

        if (usuario.getRole() == TipoUsuario.CANDIDATO && usuario.getCandidato() != null) {
            nomeExibicao = usuario.getCandidato().getNomePreferencia();
        } else if (usuario.getRole() == TipoUsuario.EMPRESA && usuario.getEmpresa() != null) {
            nomeExibicao = usuario.getEmpresa().getFantasia();
        } else {
            nomeExibicao = usuario.getUsername();
        }

        JwtClaimsSet claims = JwtClaimsSet.builder()
            .issuer("TalentUp")
            .issuedAt(now)
            .expiresAt(now.plus(1, ChronoUnit.HOURS))
            .subject(authentication.getName())
            .claim("fullName", nomeExibicao)
            .claim("roles", authentication.getAuthorities().stream()
                .map(a -> a.getAuthority().replace("ROLE_", ""))
                .collect(Collectors.toList()))
            .claim("id", usuario.getId())
            .claim("idEmpresa", usuario.getRole() == TipoUsuario.EMPRESA && usuario.getEmpresa() != null
                ? usuario.getEmpresa().getId() : 0)
            .claim("idCandidato", usuario.getRole() == TipoUsuario.CANDIDATO && usuario.getCandidato() != null
                ? usuario.getCandidato().getId() : 0)
            .build();

        return this.encoder.encode(JwtEncoderParameters.from(claims)).getTokenValue();
    }

    public boolean isTokenValid(String token) {
        try {
            Jwt jwt = decoder.decode(token);
            Instant expiration = jwt.getExpiresAt();
            Instant now = Instant.now();
            return expiration != null && expiration.isAfter(now);
        } catch (Exception e) {
            return false;
        }
    }

}