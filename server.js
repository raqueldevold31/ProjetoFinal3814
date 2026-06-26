require('dotenv').config();

const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'frontend')));

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'series_filmes_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

function validarTitulo(dados) {
  const erros = [];
  const tipos = ['Filme', 'Série'];

  if (!dados.nome || !dados.nome.trim()) {
    erros.push('O nome é obrigatório.');
  }

  if (!dados.tipo || !tipos.includes(dados.tipo)) {
    erros.push('O tipo deve ser Filme ou Série.');
  }

  if (!dados.genero || !dados.genero.trim()) {
    erros.push('O género é obrigatório.');
  }

  const ano = Number(dados.ano);
  const anoAtual = new Date().getFullYear();

  if (!Number.isInteger(ano) || ano < 1888 || ano > anoAtual + 5) {
    erros.push('O ano deve ser válido.');
  }

  if (dados.nota !== undefined && dados.nota !== '') {
    const nota = Number(dados.nota);

    if (Number.isNaN(nota) || nota < 0 || nota > 10) {
      erros.push('A nota deve estar entre 0 e 10.');
    }
  }

  return erros;
}

app.get('/api/estado', async (req, res) => {
    try {
        await pool.query('SELECT 1');
        res.json({ estado: 'ok', mensagem: 'API ligada à base de dados.' });
    } catch (error) {
        console.log(error);
        res.status(500).json({ erro: 'Erro na ligação à base de dados.' });
    }
});

app.get('/api/titulos', async (req, res) => {
  try {
    const [titulos] = await pool.query('SELECT * FROM titulos ORDER BY id ASC');
    res.json(titulos);
  } catch (erro) {
    res.status(500).json({ erro: 'Não foi possível listar os títulos.' });
  }
});

app.get('/api/titulos/:id', async (req, res) => {
  try {
    const [titulos] = await pool.query('SELECT * FROM titulos WHERE id = ?', [req.params.id]);

    if (titulos.length === 0) {
      return res.status(404).json({ erro: 'Título não encontrado.' });
    }

    res.json(titulos[0]);
  } catch (erro) {
    res.status(500).json({ erro: 'Não foi possível procurar o título.' });
  }
});

app.post('/api/titulos', async (req, res) => {
  const erros = validarTitulo(req.body);

  if (erros.length > 0) {
    return res.status(400).json({ erros });
  }

  const { nome, tipo, genero, ano } = req.body;
  const nota = req.body.nota === '' || req.body.nota === undefined ? 0 : Number(req.body.nota);
  const visto = Boolean(req.body.visto);

  try {
    const [resultado] = await pool.query(
      'INSERT INTO titulos (nome, tipo, genero, ano, nota, visto) VALUES (?, ?, ?, ?, ?, ?)',
      [nome.trim(), tipo, genero.trim(), Number(ano), nota, visto]
    );

    res.status(201).json({
      id: resultado.insertId,
      nome: nome.trim(),
      tipo,
      genero: genero.trim(),
      ano: Number(ano),
      nota,
      visto
    });
  } catch (erro) {
    res.status(500).json({ erro: 'Não foi possível criar o título.' });
  }
});

app.put('/api/titulos/:id', async (req, res) => {
  const erros = validarTitulo(req.body);

  if (erros.length > 0) {
    return res.status(400).json({ erros });
  }

  const { nome, tipo, genero, ano } = req.body;
  const nota = req.body.nota === '' || req.body.nota === undefined ? 0 : Number(req.body.nota);
  const visto = Boolean(req.body.visto);

  try {
    const [resultado] = await pool.query(
      'UPDATE titulos SET nome = ?, tipo = ?, genero = ?, ano = ?, nota = ?, visto = ? WHERE id = ?',
      [nome.trim(), tipo, genero.trim(), Number(ano), nota, visto, req.params.id]
    );

    if (resultado.affectedRows === 0) {
      return res.status(404).json({ erro: 'Título não encontrado.' });
    }

    res.json({ mensagem: 'Título atualizado.' });
  } catch (erro) {
    res.status(500).json({ erro: 'Não foi possível atualizar o título.' });
  }
});

app.patch('/api/titulos/:id/visto', async (req, res) => {
  try {
    const [titulos] = await pool.query('SELECT visto FROM titulos WHERE id = ?', [req.params.id]);

    if (titulos.length === 0) {
      return res.status(404).json({ erro: 'Título não encontrado.' });
    }

    const novoEstado = !titulos[0].visto;
    await pool.query('UPDATE titulos SET visto = ? WHERE id = ?', [novoEstado, req.params.id]);

    res.json({ mensagem: 'Estado alterado.', visto: novoEstado });
  } catch (erro) {
    res.status(500).json({ erro: 'Não foi possível alterar o estado.' });
  }
});

app.delete('/api/titulos/:id', async (req, res) => {
  try {
    const [resultado] = await pool.query('DELETE FROM titulos WHERE id = ?', [req.params.id]);

    if (resultado.affectedRows === 0) {
      return res.status(404).json({ erro: 'Título não encontrado.' });
    }

    res.json({ mensagem: 'Título apagado.' });
  } catch (erro) {
    res.status(500).json({ erro: 'Não foi possível apagar o título.' });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor iniciado em http://localhost:${PORT}`);
});
