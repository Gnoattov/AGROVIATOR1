package com.agroviator.service;

import com.agroviator.model.Usuario;
import com.agroviator.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class UsuarioService {

    @Autowired
    private UsuarioRepository usuarioRepository;

    // Salvar um novo usuário
    public Usuario salvarUsuario(Usuario usuario) {
        return usuarioRepository.save(usuario);
    }

    // Buscar usuário por email
    public Usuario buscarPorEmail(String email) {
        return usuarioRepository.findByEmail(email).orElse(null);
    }

    // Verificar se email já existe
    public boolean emailExiste(String email) {
        return usuarioRepository.existsByEmail(email);
    }

    // Verificar se CPF já existe - NOVO MÉTODO
    public boolean cpfExiste(String cpf) {
        return usuarioRepository.existsByCpf(cpf);
    }

    // Buscar usuário por ID
    public Usuario buscarPorId(Long id) {
        return usuarioRepository.findById(id).orElse(null);
    }

    // Buscar usuário por CPF - NOVO MÉTODO
    public Usuario buscarPorCpf(String cpf) {
        return usuarioRepository.findByCpf(cpf).orElse(null);
    }

    // Excluir usuário
    public void excluirUsuario(Long id) {
        usuarioRepository.deleteById(id);
    }
}