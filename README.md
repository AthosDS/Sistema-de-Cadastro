# Sistema de Cadastro de Usuários

Um sistema web simples para cadastro de usuários com validação em tempo real.

## Funcionalidades

- Formulário de cadastro com campos: nome, usuário, senha, email e idade
- Validação em tempo real dos campos
- Tratamento de erros modularizado
- Interface responsiva e moderna
- Mensagens de erro específicas para cada campo

## Validações Implementadas

- **Nome**: Mínimo 2 caracteres, apenas letras e espaços
- **Usuário**: 3-20 caracteres, letras, números e underscore
- **Senha**: Mínimo 6 caracteres com pelo menos 1 letra e 1 número
- **Email**: Formato válido de email
- **Idade**: Maior de 18 anos

## Como usar

1. Abra o arquivo `index.html` no navegador
2. Preencha os campos do formulário
3. As validações ocorrem automaticamente ao sair de cada campo
4. Clique em "Cadastrar" para submeter o formulário

## Estrutura do Projeto

```
├── index.html    # Estrutura HTML do formulário
├── script.js     # Lógica de validação e tratamento de erros
├── styles.css    # Estilos CSS
└── README.md     # Este arquivo
```

## Tecnologias

- HTML5
- CSS3
- JavaScript (Vanilla)