package com.talentup.talentup.security;

import com.nimbusds.jose.jwk.JWK;
import com.nimbusds.jose.jwk.JWKSet;
import com.nimbusds.jose.jwk.RSAKey;
import com.nimbusds.jose.jwk.source.ImmutableJWKSet;
import com.nimbusds.jose.jwk.source.JWKSource;
import com.nimbusds.jose.proc.SecurityContext;

import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.ProviderManager;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.NimbusJwtDecoder;
import org.springframework.security.oauth2.jwt.NimbusJwtEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationConverter;
import org.springframework.security.oauth2.server.resource.authentication.JwtGrantedAuthoritiesConverter;

@Configuration
@EnableConfigurationProperties(RsaKeyProperties.class)
public class SecurityConfig {
    private final RsaKeyProperties rsaKeys;

    private final String[] AUTH_WHITELIST = {
            "/swagger-resources",
            "/swagger-resources/**",
            "/configuration/ui",
            "/configuration/security",
            "/swagger-ui.html",
            "/webjars/**",
            "/v3/api-docs/**",
            "/api/public/**",
            "/api/public/authenticate",
            "/actuator/*",
            "/swagger-ui/**"
    };

    public SecurityConfig(RsaKeyProperties rsaKeys) {
        this.rsaKeys = rsaKeys;
    }

    @Bean
    public AuthenticationManager authenticationManager(UserDetailsService userDetailsService, PasswordEncoder encoder) {
        var authProvider = new DaoAuthenticationProvider();
        authProvider.setUserDetailsService(userDetailsService);
        authProvider.setPasswordEncoder(encoder);
        return new ProviderManager(authProvider);
    }

    @Bean
    public JwtAuthenticationConverter jwtAuthenticationConverter() {
        JwtGrantedAuthoritiesConverter grantedAuthoritiesConverter = new JwtGrantedAuthoritiesConverter();
        grantedAuthoritiesConverter.setAuthorityPrefix("ROLE_");
        grantedAuthoritiesConverter.setAuthoritiesClaimName("roles");

        JwtAuthenticationConverter authenticationConverter = new JwtAuthenticationConverter();
        authenticationConverter.setJwtGrantedAuthoritiesConverter(grantedAuthoritiesConverter);
        return authenticationConverter;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        return http
                .csrf(AbstractHttpConfigurer::disable)
                .cors(Customizer.withDefaults())
                .authorizeHttpRequests(auth -> {
                    auth.requestMatchers(AUTH_WHITELIST).permitAll();

                    // AUTENTICAÇÃO
                    auth.requestMatchers(HttpMethod.POST, "/login").permitAll();
                    auth.requestMatchers(HttpMethod.POST, "/verificarToken").permitAll();

                    // CANDIDATOS
                    auth.requestMatchers(HttpMethod.POST, "/candidatos").permitAll();
                    auth.requestMatchers(HttpMethod.GET, "/candidatos").authenticated();
                    auth.requestMatchers(HttpMethod.GET, "/candidatos/{id}").permitAll();

                    // EMPRESAS
                    auth.requestMatchers(HttpMethod.POST, "/empresas").permitAll();
                    auth.requestMatchers(HttpMethod.GET, "/empresas").authenticated();

                    // APIS
                    auth.requestMatchers(HttpMethod.GET, "/cnpj/{cnpj}").permitAll();

                    // VAGAS
                    auth.requestMatchers(HttpMethod.GET, "/vagas").permitAll();
                    auth.requestMatchers(HttpMethod.GET, "/vagas/aleatorias").permitAll();
                    auth.requestMatchers(HttpMethod.GET, "/vagas/*").permitAll();
                    auth.requestMatchers(HttpMethod.GET, "/vagas/departamento/**").permitAll();
                    auth.requestMatchers(HttpMethod.POST, "/vagas").hasRole("EMPRESA");
                    auth.requestMatchers(HttpMethod.GET, "/vagas/*/candidatos").permitAll();

                    // INSCRIÇÕES
                    auth.requestMatchers(HttpMethod.GET, "/inscricoes/candidato/{candidatoId}").permitAll();
                    auth.requestMatchers(HttpMethod.POST, "/inscricoes").hasRole("CANDIDATO");

                    // PERFIL
                    auth.requestMatchers(HttpMethod.GET, "/perfil").authenticated();
                    auth.requestMatchers(HttpMethod.POST, "/perfil/foto").permitAll();

                    // CURRÍCULOS E IMAGENS
                    auth.requestMatchers(HttpMethod.GET, "/imagens/**").permitAll();
                    auth.requestMatchers(HttpMethod.GET, "/curriculos/**").permitAll();
                    auth.requestMatchers(HttpMethod.POST, "/curriculo").permitAll();
                    auth.requestMatchers(HttpMethod.GET, "/curriculo").permitAll();

                    // ENTREVISTAS
                    auth.requestMatchers(HttpMethod.POST, "/entrevista").hasRole("EMPRESA");
                    auth.requestMatchers(HttpMethod.DELETE, "/entrevista/{idEntrevista}").hasRole("EMPRESA");
                    auth.requestMatchers(HttpMethod.GET, "/entrevista/vaga/{vagaId}").hasRole("EMPRESA");

                    // Liberando acesso para qualquer um (sem autenticação) para consultas por inscrição
                    auth.requestMatchers(HttpMethod.GET, "/entrevista/inscricao/**").permitAll();

                    auth.requestMatchers(HttpMethod.PUT, "/inscricoes/{id}/recusar").hasRole("EMPRESA");

                    // FASE FINAL E CONTRATAÇÃO
                    auth.requestMatchers(HttpMethod.POST, "/fase-final").hasRole("EMPRESA");
                    auth.requestMatchers(HttpMethod.POST, "/fase-final/vaga/{vagaId}").hasRole("EMPRESA");
                    auth.requestMatchers(HttpMethod.GET, "/entrevista/nao-concluidas").hasRole("EMPRESA");
                    auth.requestMatchers(HttpMethod.GET, "/fase-final/{id}/candidatos").hasRole("EMPRESA");
                    auth.requestMatchers(HttpMethod.POST, "/contratacao").hasRole("EMPRESA");
                    auth.requestMatchers(HttpMethod.GET, "/contratacao/empresa/{empresaId}").hasRole("EMPRESA");

                    auth.anyRequest().authenticated();
                })
                .oauth2ResourceServer(oauth2 -> oauth2
                        .jwt(jwt -> jwt.jwtAuthenticationConverter(jwtAuthenticationConverter()))
                )
                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .build();
    }

    @Bean
    JwtDecoder jwtDecoder() {
        return NimbusJwtDecoder.withPublicKey(rsaKeys.publicKey()).build();
    }

    @Bean
    JwtEncoder jwtEncoder() {
        JWK jwk = new RSAKey.Builder(rsaKeys.publicKey()).privateKey(rsaKeys.privateKey()).build();
        JWKSource<SecurityContext> jwks = new ImmutableJWKSet<>(new JWKSet(jwk));
        return new NimbusJwtEncoder(jwks);
    }

    @Bean
    PasswordEncoder encoder() {
        return new BCryptPasswordEncoder();
    }
}
