package com.agroviator.repository;

import com.agroviator.model.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface UsuarioRepository extends JpaRepository<Usuario, Long> {

    // Método para buscar usuário por email
    Optional<Usuario> findByEmail(String email);

    // Método para verificar se email já existe
    boolean existsByEmail(String email);

    // NOVO: Método para buscar usuário por CPF
    Optional<Usuario> findByCpf(String cpf);

    // NOVO: Método para verificar se CPF já existe
    boolean existsByCpf(String cpf);
}