const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Middlewares
app.use(cors());
app.use(express.json()); // Permite receber JSON no corpo da requisição

// Banco de dados em memória (Array)
const usuarios = [];

// 1. Rota de Cadastro (POST)
app.post('/api/cadastro', (0, (req, res) => {
    const { nome, email, senha, perfil } = req.body;

    // Validações básicas
    if (!nome || !email || !senha || !perfil) {
        return res.status(400).json({ erro: 'Todos os campos são obrigatórios.' });
    }

    if (perfil !== 'Aluno' && perfil !== 'Professor') {
        return res.status(400).json({ erro: 'Perfil inválido. Escolha Aluno ou Professor.' });
    }

    // Verificar se o e-mail já está cadastrado
    const usuarioExiste = usuarios.find(u => u.email === email);
    if (usuarioExiste) {
        return res.status(400).json({ erro: 'Este e-mail já está cadastrado.' });
    }

    // Salva no array
    const novoUsuario = { nome, email, senha, perfil };
    usuarios.push(novoUsuario);

    return res.status(201).json({ mensagem: 'Usuário cadastrado com sucesso!', usuario: { nome, email, perfil } });
}));

// 2. Rota de Login (POST)
app.post('/api/login', (req, res) => {
    const { email, senha } = req.body;

    if (!email || !senha) {
        return res.status(400).json({ erro: 'E-mail e senha são obrigatórios.' });
    }

    // Busca o usuário
    const usuario = usuarios.find(u => u.email === email && u.senha === senha);

    if (!usuario) {
        return res.status(401).json({ erro: 'E-mail ou senha incorretos.' });
    }

    // Retorna os dados do usuário se o login for bem-sucedido (sem a senha por segurança)
    return res.json({
        mensagem: 'Login bem-sucedido!',
        usuario: {
            nome: usuario.nome,
            email: usuario.email,
            perfil: usuario.perfil
        }
    });
});

// Iniciar o servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});