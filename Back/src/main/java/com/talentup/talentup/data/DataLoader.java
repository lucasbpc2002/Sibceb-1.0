package com.talentup.talentup.data;

import com.talentup.talentup.models.*;
import com.talentup.talentup.models.vagas.*;
import com.talentup.talentup.repositories.CandidatoRepository;
import com.talentup.talentup.repositories.EmpresaRepository;
import com.talentup.talentup.repositories.UsuarioRepository;
import com.talentup.talentup.repositories.VagaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import java.time.LocalDateTime;
import java.util.Arrays;

@Configuration
@RequiredArgsConstructor
public class DataLoader implements CommandLineRunner {

    private final CandidatoRepository candidatoRepository;
    private final EmpresaRepository empresaRepository;
    private final VagaRepository vagaRepository;
    private final UsuarioRepository usuarioRepository;

 @Override
public void run(String... args) {
    if (empresaRepository.count() > 0 || candidatoRepository.count() > 0 || vagaRepository.count() > 0 || usuarioRepository.count() > 0) {
        return;
    }

    BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    Empresa empresa1 = new Empresa(null, "Empresa 1", "Empresa", "Empresa de tecnologia", "TI", "1199999999", "empresa@gmail.com", encoder.encode("12345"), "Rua da Tecnologia", 100, "Centro", "Sala 10", "São Paulo", "01000-000", "SP", null, null);
    empresaRepository.save(empresa1);

    Vaga vaga1 = new Vaga(null, "Desenvolvedor Java", "Atuar com desenvolvimento de APIs", departamento.TECNOLOGIADAINFORMACAO, TipoVaga.PRESENCIAL, Arrays.asList("Teste técnico", "Entrevista técnica", "Entrevista RH"), 2500, "VR, VT, Home Office", LocalDateTime.now(), LocalDateTime.now().plusDays(30), StatusVaga.ABERTA, ModalidadeVaga.ESTAGIO, empresa1, null);
    Vaga vaga2 = new Vaga(null, "Analista de Dados", "Analisar bases de dados",departamento.TECNOLOGIADAINFORMACAO, TipoVaga.PRESENCIAL, Arrays.asList("Entrevista técnica", "Painel de negócios"), 4000, "VR, VT, Plano de Saúde", LocalDateTime.now(), LocalDateTime.now().plusDays(30), StatusVaga.ABERTA, ModalidadeVaga.ESTAGIO, empresa1, null);
    vagaRepository.saveAll(Arrays.asList(vaga1, vaga2));

    Candidato candidato1 = new Candidato(null, "Candidato", "Candidato", "12345678900", "558400000000", "candidato@gmail.com", encoder.encode("12345"), "Engenharia de Software", "Rua das Flores", 123, "Centro", "Apto 12", "São Paulo", "01001-000", "SP", "curriculo_joao.pdf", "Ativo", "USP", "20210001", "foto_joao.png", null);
    candidatoRepository.save(candidato1);

    Usuario usuarioCandidato = new Usuario(null, candidato1.getEmail(), candidato1.getSenha(), candidato1, null, TipoUsuario.CANDIDATO);
    Usuario usuarioEmpresa = new Usuario(null, empresa1.getEmail(), empresa1.getSenha(), null, empresa1, TipoUsuario.EMPRESA);

    usuarioRepository.saveAll(Arrays.asList(usuarioCandidato, usuarioEmpresa));
}

}
