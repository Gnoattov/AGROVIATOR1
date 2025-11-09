package com.agroviator.model;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "usuarios")
public class Usuario {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String nome;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(nullable = false)
    private String senha;

    // Novos campos adicionados
    @Column(nullable = false, unique = true)
    private String cpf;

    @Column(nullable = false)
    private String telefone;

    private LocalDate dataNascimento;

    @Column(nullable = false)
    private String nomePropriedade;

    @Column(nullable = false)
    private Double tamanhoPropriedade;

    @Column(nullable = false)
    private String tipoCultura;

    @Column(nullable = false)
    private String enderecoPropriedade;

    @Column(nullable = false)
    private String experienciaAgricola;

    private boolean newsletter = false;

    // Construtor vazio (OBRIGATÓRIO)
    public Usuario() {
    }

    // Construtor com parâmetros básicos
    public Usuario(String nome, String email, String senha) {
        this.nome = nome;
        this.email = email;
        this.senha = senha;
    }

    // ========== GETTERS E SETTERS ==========

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getSenha() {
        return senha;
    }

    public void setSenha(String senha) {
        this.senha = senha;
    }

    // Novos getters e setters
    public String getCpf() {
        return cpf;
    }

    public void setCpf(String cpf) {
        this.cpf = cpf;
    }

    public String getTelefone() {
        return telefone;
    }

    public void setTelefone(String telefone) {
        this.telefone = telefone;
    }

    public LocalDate getDataNascimento() {
        return dataNascimento;
    }

    public void setDataNascimento(LocalDate dataNascimento) {
        this.dataNascimento = dataNascimento;
    }

    public String getNomePropriedade() {
        return nomePropriedade;
    }

    public void setNomePropriedade(String nomePropriedade) {
        this.nomePropriedade = nomePropriedade;
    }

    public Double getTamanhoPropriedade() {
        return tamanhoPropriedade;
    }

    public void setTamanhoPropriedade(Double tamanhoPropriedade) {
        this.tamanhoPropriedade = tamanhoPropriedade;
    }

    public String getTipoCultura() {
        return tipoCultura;
    }

    public void setTipoCultura(String tipoCultura) {
        this.tipoCultura = tipoCultura;
    }

    public String getEnderecoPropriedade() {
        return enderecoPropriedade;
    }

    public void setEnderecoPropriedade(String enderecoPropriedade) {
        this.enderecoPropriedade = enderecoPropriedade;
    }

    public String getExperienciaAgricola() {
        return experienciaAgricola;
    }

    public void setExperienciaAgricola(String experienciaAgricola) {
        this.experienciaAgricola = experienciaAgricola;
    }

    public boolean isNewsletter() {
        return newsletter;
    }

    public void setNewsletter(boolean newsletter) {
        this.newsletter = newsletter;
    }

    // Método toString para debug
    @Override
    public String toString() {
        return "Usuario{" +
                "id=" + id +
                ", nome='" + nome + '\'' +
                ", email='" + email + '\'' +
                ", cpf='" + cpf + '\'' +
                ", telefone='" + telefone + '\'' +
                ", nomePropriedade='" + nomePropriedade + '\'' +
                '}';
    }
}