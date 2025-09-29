package com.talentup.talentup.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import com.talentup.talentup.models.Usuario;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {
    Usuario findByEmail(String email);
    boolean existsByEmail(String email);
}