package com.evolcoin.backend.repository;

import com.evolcoin.backend.entity.Ingreso;
import org.springframework.data.jpa.repository.JpaRepository;

public interface IngresoRepository extends JpaRepository<Ingreso, Long> {

}