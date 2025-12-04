const express = require('express');
const bcrypt = require('bcrypt'); 
const db = require('./db'); 

const path = require('path');

const app = express();
const PORT = 8081;


app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));


app.get('/', (req, res) => { res.redirect('/login'); });


app.get('/cadastro', (req, res) => { res.render('cadastro', { mensagem: null }); });

app.post('/cadastro', async (req, res) => {
    
    const dbPool = await db;
    
    const { nome, data_nascimento, cpf, email, senha } = req.body;
    try {
        const saltRounds = 10;
        const senhaHash = await bcrypt.hash(senha, saltRounds); 

        const sql = `INSERT INTO usuarios (nome, data_nascimento, cpf, email, senha) VALUES (?, ?, ?, ?, ?)`;
        const values = [nome, data_nascimento, cpf, email, senhaHash];
        await dbPool.execute(sql, values);

        res.render('cadastro', { mensagem: 'Cadastro realizado com sucesso! Faça seu login.' }); 
        
    } catch (error) {
        console.error('Erro ao cadastrar:', error.message);
        let mensagemErro = (error.code === 'ER_DUP_ENTRY') 
            ? 'E-mail ou CPF já cadastrado no sistema.' : ' Erro desconhecido no cadastro.';
        res.render('cadastro', { mensagem: mensagemErro });
    }
});


app.get('/login', (req, res) => { res.render('login', { mensagem: null }); });

app.post('/login', async (req, res) => {
   
    const dbPool = await db;

    const { email, senha } = req.body;
    try {
        const sql = 'SELECT id, senha FROM usuarios WHERE email = ?';
        const [rows] = await dbPool.execute(sql, [email]);
        const usuario = rows[0];

        if (!usuario) {
            return res.render('login', { mensagem: ' Credenciais inválidas.' });
        }

        const match = await bcrypt.compare(senha, usuario.senha); 

        if (match) {
            res.send(` Login realizado com sucesso! Bem-vindo(a), usuário ID: ${usuario.id}`);
        } else {
            res.render('login', { mensagem: ' Credenciais inválidas.' });
        }
    } catch (error) {
        console.error('Erro durante o login:', error);
        res.status(500).render('login', { mensagem: ' Erro no servidor. Tente novamente.' });
    }
});

app.listen(PORT, () => {
    console.log('Servidor rodando em http://localhost:8081');
});