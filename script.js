// Sistema de Cadastro com Validação

// ===== FUNÇÕES DE VALIDAÇÃO =====

function validarNome(nome) {
    if (!nome || nome.trim() === '' || nome.trim().length < 2 || !/^[a-zA-ZÀ-ÿ\s]+$/.test(nome.trim())) {
        throw new Error('nome:O nome deve ter pelo menos 2 caracteres e conter apenas letras e espaços.');
    }
}

function validarUsuario(usuario) {
    if (!usuario || usuario.trim() === '' || usuario.trim().length < 3 || usuario.trim().length > 20 || !/^[a-zA-Z0-9_]+$/.test(usuario.trim())) {
        throw new Error('usuario:O nome de usuário deve ter entre 3-20 caracteres e conter apenas letras, números e underline.');
    }
}

function validarSenha(senha) {
    if (!senha || senha === '' || senha.length < 6 || !/[a-zA-Z]/.test(senha) || !/[0-9]/.test(senha)) {
        throw new Error('senha:A senha deve ter pelo menos 6 caracteres, uma letra e um número.');
    }
}

function validarEmail(email) {
    if (!email || email.trim() === '' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        throw new Error('email:Digite um email válido. (ex@exemplo.com)');
    }
}

function validarIdade(idade) {
    var idadeNumero = parseInt(idade);
    if (!idade || idade === '' || isNaN(idadeNumero) || idadeNumero < 18 || idadeNumero > 120) {
        throw new Error('idade:Você deve ser maior de idade (18+).');
    }
}

// ===== FUNÇÕES DE INTERFACE =====

function mostrarErro(campo, mensagem) {
    var elementoErro = document.getElementById('erro-' + campo);
    var inputCampo = document.getElementById(campo);
    
    if (elementoErro) {
        elementoErro.textContent = mensagem;
    }
    if (inputCampo) {
        inputCampo.classList.add('erro-campo');
    }
}

function limparErro(campo) {
    var elementoErro = document.getElementById('erro-' + campo);
    var inputCampo = document.getElementById(campo);
    
    if (elementoErro) {
        elementoErro.textContent = '';
    }
    if (inputCampo) {
        inputCampo.classList.remove('erro-campo');
    }
    esconderSucesso();
}

function limparErros() {
    var camposErro = document.querySelectorAll('.erro');
    for (var i = 0; i < camposErro.length; i++) {
        camposErro[i].textContent = '';
    }
    
    var inputs = document.querySelectorAll('input');
    for (var i = 0; i < inputs.length; i++) {
        inputs[i].classList.remove('erro-campo');
    }
}

function mostrarSucesso(mensagem) {
    var mensagemSucesso = document.getElementById('mensagem-sucesso');
    mensagemSucesso.textContent = mensagem;
    mensagemSucesso.classList.add('mostrar');
}

function esconderSucesso() {
    var mensagemSucesso = document.getElementById('mensagem-sucesso');
    mensagemSucesso.classList.remove('mostrar');
    mensagemSucesso.textContent = '';
}

// ===== FUNÇÃO PRINCIPAL DE CADASTRO =====

function processarCadastro(evento) {
    evento.preventDefault();
    
    limparErros();
    esconderSucesso();
    
    // Coleta os valores dos campos
    var nome = document.getElementById('nome').value;
    var usuario = document.getElementById('usuario').value;
    var senha = document.getElementById('senha').value;
    var email = document.getElementById('email').value;
    var idade = document.getElementById('idade').value;
    
    var erros = [];
    
    // Valida todos os campos e coleta os erros
    try {
        validarNome(nome);
    } catch (erro) {
        erros.push(erro.message);
    }
    
    try {
        validarUsuario(usuario);
    } catch (erro) {
        erros.push(erro.message);
    }
    
    try {
        validarSenha(senha);
    } catch (erro) {
        erros.push(erro.message);
    }
    
    try {
        validarEmail(email);
    } catch (erro) {
        erros.push(erro.message);
    }
    
    try {
        validarIdade(idade);
    } catch (erro) {
        erros.push(erro.message);
    }
    
    // Exibe todos os erros encontrados
    if (erros.length > 0) {
        for (var i = 0; i < erros.length; i++) {
            var mensagemCompleta = erros[i];
            var partes = mensagemCompleta.split(':');
            var campo = partes[0];
            var mensagem = partes[1];
            
            mostrarErro(campo, mensagem);
        }
    } else {
        // Cadastro realizado com sucesso
        mostrarSucesso('Cadastro realizado com sucesso!');
        
        setTimeout(function() {
            document.getElementById('formulario-cadastro').reset();
        }, 2000);
    }
}

// ===== VALIDAÇÃO EM TEMPO REAL =====

function validarCampoIndividual(campo, valor) {
    try {
        limparErro(campo);
        
        switch(campo) {
            case 'nome':
                validarNome(valor);
                break;
            case 'usuario':
                validarUsuario(valor);
                break;
            case 'senha':
                validarSenha(valor);
                break;
            case 'email':
                validarEmail(valor);
                break;
            case 'idade':
                validarIdade(valor);
                break;
        }
    } catch (error) {
        var mensagemCompleta = error.message;
        var partes = mensagemCompleta.split(':');
        var campo = partes[0];
        var mensagem = partes[1];
        
        mostrarErro(campo, mensagem);
    }
}

function adicionarEventosValidacao() {
    var campos = ['nome', 'usuario', 'senha', 'email', 'idade'];
    
    for (var i = 0; i < campos.length; i++) {
        (function(campo) {
            var elemento = document.getElementById(campo);
            if (elemento) {
                // Validação durante a digitação
                elemento.addEventListener('input', function() {
                    validarCampoIndividual(campo, elemento.value);
                });
                
                // Remove erro ao sair do campo
                elemento.addEventListener('blur', function() {
                    limparErro(campo);
                });
            }
        })(campos[i]);
    }
}

// ===== INICIALIZAÇÃO =====

function inicializar() {
    var formulario = document.getElementById('formulario-cadastro');
    
    if (formulario) {
        formulario.addEventListener('submit', processarCadastro);
    }
    
    adicionarEventosValidacao();
}

// Inicia o sistema quando a página carregar
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inicializar);
} else {
    inicializar();
}