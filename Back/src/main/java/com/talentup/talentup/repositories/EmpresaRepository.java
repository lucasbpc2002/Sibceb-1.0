package com.talentup.talentup.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.talentup.talentup.models.Empresa;



@Repository
public interface EmpresaRepository extends JpaRepository<Empresa, Long> {
}