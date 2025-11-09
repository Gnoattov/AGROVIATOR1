package com.agroviator.repository;

import com.agroviator.model.Fazenda;
import com.agroviator.model.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface FazendaRepository extends JpaRepository<Fazenda, Long> {
    List<Fazenda> findByProprietario(Usuario proprietario);
}