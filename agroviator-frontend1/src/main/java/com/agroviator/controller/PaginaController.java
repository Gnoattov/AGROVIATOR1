package com.agroviator.controller;

import com.agroviator.model.Usuario;
import com.agroviator.service.UsuarioService;
import jakarta.servlet.http.HttpSession;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;

@Controller
public class PaginaController {

    @Autowired
    private UsuarioService usuarioService;

    // Página inicial pública
    @GetMapping("/")
    public String inicio() {
        return "inicio";
    }

    // Página de login
    @GetMapping("/login")
    public String login() {
        return "login";
    }

    // Página de cadastro
    @GetMapping("/cadastro")
    public String cadastro(Model model) {
        model.addAttribute("usuario", new Usuario());
        return "cadastro";
    }

    // Processar cadastro - ATUALIZADO com novos campos
    @PostMapping("/cadastrar")
    public String cadastrarUsuario(
            @RequestParam String nome,
            @RequestParam String email,
            @RequestParam String senha,
            @RequestParam String cpf,
            @RequestParam String telefone,
            @RequestParam(required = false) String dataNascimento,
            @RequestParam String nomePropriedade,
            @RequestParam Double tamanhoPropriedade,
            @RequestParam String tipoCultura,
            @RequestParam String enderecoPropriedade,
            @RequestParam String experienciaAgricola,
            @RequestParam(required = false, defaultValue = "false") boolean newsletter,
            Model model) {

        // Verificar se email já existe
        if (usuarioService.emailExiste(email)) {
            model.addAttribute("erro", "Email já cadastrado!");
            return "cadastro";
        }

        // Verificar se CPF já existe
        if (usuarioService.cpfExiste(cpf)) {
            model.addAttribute("erro", "CPF já cadastrado!");
            return "cadastro";
        }

        // Criar novo usuário com todos os dados
        Usuario usuario = new Usuario();
        usuario.setNome(nome);
        usuario.setEmail(email);
        usuario.setSenha(senha);
        usuario.setCpf(cpf);
        usuario.setTelefone(telefone);

        // Converter data de nascimento se fornecida
        if (dataNascimento != null && !dataNascimento.isEmpty()) {
            usuario.setDataNascimento(LocalDate.parse(dataNascimento));
        }

        usuario.setNomePropriedade(nomePropriedade);
        usuario.setTamanhoPropriedade(tamanhoPropriedade);
        usuario.setTipoCultura(tipoCultura);
        usuario.setEnderecoPropriedade(enderecoPropriedade);
        usuario.setExperienciaAgricola(experienciaAgricola);
        usuario.setNewsletter(newsletter);

        // Salvar usuário
        usuarioService.salvarUsuario(usuario);
        return "redirect:/login?sucesso=true";
    }

    // Processar login
    @PostMapping("/login")
    public String processarLogin(@RequestParam String email,
                                 @RequestParam String senha,
                                 HttpSession session,
                                 Model model) {
        Usuario usuario = usuarioService.buscarPorEmail(email);

        if (usuario != null && usuario.getSenha().equals(senha)) {
            // Login bem-sucedido - salva usuário na sessão
            session.setAttribute("usuarioLogado", usuario);
            return "redirect:/dashboard";
        } else {
            // Login falhou
            model.addAttribute("erro", "Email ou senha incorretos!");
            return "login";
        }
    }

    // Página do Dashboard (área logada)
    @GetMapping("/dashboard")
    public String dashboard(HttpSession session, Model model) {
        Usuario usuario = (Usuario) session.getAttribute("usuarioLogado");

        if (usuario == null) {
            return "redirect:/login";
        }

        model.addAttribute("usuario", usuario);
        return "dashboard";
    }

    // Página de Agendamentos
    @GetMapping("/agendamentos")
    public String agendamentos(HttpSession session, Model model) {
        Usuario usuario = (Usuario) session.getAttribute("usuarioLogado");

        if (usuario == null) {
            return "redirect:/login";
        }

        model.addAttribute("usuario", usuario);
        return "agendamentos";
    }

    // NOVO: Página Minha Conta
    @GetMapping("/minha-conta")
    public String minhaConta(HttpSession session, Model model) {
        Usuario usuario = (Usuario) session.getAttribute("usuarioLogado");

        if (usuario == null) {
            return "redirect:/login";
        }

        model.addAttribute("usuario", usuario);
        return "minhaconta";
    }

    // NOVO: Processar atualização da conta
    @PostMapping("/atualizar-conta")
    public String atualizarConta(
            @RequestParam String nome,
            @RequestParam String email,
            @RequestParam String telefone,
            @RequestParam(required = false) String dataNascimento,
            @RequestParam String nomePropriedade,
            @RequestParam Double tamanhoPropriedade,
            @RequestParam String tipoCultura,
            @RequestParam String enderecoPropriedade,
            @RequestParam String experienciaAgricola,
            @RequestParam(required = false) String novaSenha,
            @RequestParam(required = false, defaultValue = "false") boolean newsletter,
            HttpSession session,
            Model model) {

        Usuario usuario = (Usuario) session.getAttribute("usuarioLogado");

        if (usuario == null) {
            return "redirect:/login";
        }

        try {
            // Verificar se o email já existe (para outro usuário)
            Usuario usuarioComEmail = usuarioService.buscarPorEmail(email);
            if (usuarioComEmail != null && !usuarioComEmail.getId().equals(usuario.getId())) {
                model.addAttribute("erro", "Este email já está sendo usado por outro usuário!");
                model.addAttribute("usuario", usuario);
                return "minhaconta";
            }

            // Atualizar dados do usuário
            usuario.setNome(nome);
            usuario.setEmail(email);
            usuario.setTelefone(telefone);

            if (dataNascimento != null && !dataNascimento.isEmpty()) {
                usuario.setDataNascimento(LocalDate.parse(dataNascimento));
            } else {
                usuario.setDataNascimento(null);
            }

            usuario.setNomePropriedade(nomePropriedade);
            usuario.setTamanhoPropriedade(tamanhoPropriedade);
            usuario.setTipoCultura(tipoCultura);
            usuario.setEnderecoPropriedade(enderecoPropriedade);
            usuario.setExperienciaAgricola(experienciaAgricola);
            usuario.setNewsletter(newsletter);

            // Atualizar senha se fornecida
            if (novaSenha != null && !novaSenha.trim().isEmpty()) {
                usuario.setSenha(novaSenha);
            }

            // Salvar alterações
            usuarioService.salvarUsuario(usuario);

            // Atualizar usuário na sessão
            session.setAttribute("usuarioLogado", usuario);

            model.addAttribute("sucesso", "Dados atualizados com sucesso!");
            model.addAttribute("usuario", usuario);

        } catch (Exception e) {
            model.addAttribute("erro", "Erro ao atualizar dados: " + e.getMessage());
            model.addAttribute("usuario", usuario);
        }

        return "minhaconta";
    }

    // NOVO: Excluir conta
    @PostMapping("/excluir-conta")
    public String excluirConta(HttpSession session) {
        Usuario usuario = (Usuario) session.getAttribute("usuarioLogado");

        if (usuario != null) {
            usuarioService.excluirUsuario(usuario.getId());
            session.removeAttribute("usuarioLogado");
        }

        return "redirect:/login?contaExcluida=true";
    }

    // Logout
    @GetMapping("/logout")
    public String logout(HttpSession session) {
        session.removeAttribute("usuarioLogado");
        return "redirect:/login?logout=true";
    }

    // Página de teste
    @GetMapping("/teste")
    public String teste() {
        return "teste";
    }
}