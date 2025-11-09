package com.agroviator.repository;

import com.agroviator.model.Servico;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDateTime;
import java.util.List;

public interface ServicoRepository extends JpaRepository<Servico, Long> {
    List<Servico> findByDataHoraBetween(LocalDateTime inicio, LocalDateTime fim);
    List<Servico> findByFazendaId(Long fazendaId);
}