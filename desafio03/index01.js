

class UsuarioAntes {
    constructor(nome, email) {
        this.nome = nome;
        this.email = email;
    }

    atualizarNome(novoNome) {
        this.nome = novoNome;
    }

    validarEmail() {
        return this.email.includes('@');
    }

    salvarNoBanco() {
        console.log(`Salvando ${this.nome} no banco de dados...`);
    }

    enviarEmail(mensagem) {
        console.log(`Enviando email para ${this.email}: ${mensagem}`);
    }
}


class Usuario {
    constructor(nome, email) {
        this.nome = nome;
        this.email = email;
    }

    atualizarNome(novoNome) {
        this.nome = novoNome;
    }

    atualizarEmail(novoEmail) {
        this.email = novoEmail;
    }
}

class ValidadorEmail {
    static validar(email) {
        return email.includes('@') && email.includes('.');
    }
}

class RepositorioUsuario {
    salvar(usuario) {
        console.log(`Salvando ${usuario.nome} (${usuario.email}) no banco de dados...`);
        return true;
    }

    buscarPorEmail(email) {
        console.log(`Buscando usuário com email: ${email}`);
        return null;
    }
}

class ServicoEmail {
    enviar(usuario, mensagem) {
        console.log(`Enviando email para ${usuario.email}: ${mensagem}`);
        return true;
    }
}

console.log("=== Exemplo: Single Responsibility Principle ===\n");

const usuario = new Usuario("João Silva", "joao@example.com");
console.log("Usuário criado:", usuario);

const emailValido = ValidadorEmail.validar(usuario.email);
console.log(`Email válido: ${emailValido}`);

const repositorio = new RepositorioUsuario();
repositorio.salvar(usuario);

const servicoEmail = new ServicoEmail();
servicoEmail.enviar(usuario, "Bem-vindo ao sistema!");

console.log("\n✅ Cada classe tem apenas UMA responsabilidade!");
console.log("✅ Mudanças em validação não afetam persistência");
console.log("✅ Mudanças em email não afetam dados do usuário");