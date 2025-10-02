const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Conectar ou criar banco SQLite
const db = new sqlite3.Database('database.db', (err) => {
  if (err) {
    console.error('Erro ao conectar ao SQLite:', err.message);
  } else {
    console.log('Conectado ao SQLite');
  }
});

// Criar tabela se não existir
db.run(`CREATE TABLE IF NOT EXISTS computadores (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  cliente TEXT,
  unidade TEXT,
  codigo TEXT UNIQUE,
  hostname TEXT,
  ip TEXT,
  setor TEXT,
  sistema TEXT,
  antivirus TEXT,
  ram TEXT,
  office TEXT,
  processador TEXT,
  armazenamento TEXT,
  marca TEXT,
  licensas TEXT,
  status TEXT,
  criadoPor TEXT,
  criadoEm TEXT,
  editadoPor TEXT,
  editadoEm TEXT
)`, (err) => {
  if (err) {
    console.error('Erro ao criar tabela:', err.message);
  }
});

// Rotas
app.get('/api/computadores', (req, res) => {
  db.all('SELECT * FROM computadores', [], (err, rows) => {
    if (err) {
      console.error('Erro ao buscar computadores:', err.message);
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }
    res.json(rows);
  });
});

app.post('/api/computadores', (req, res) => {
  const c = req.body;
  const stmt = `INSERT INTO computadores
    (cliente, unidade, codigo, hostname, ip, setor, sistema, antivirus, ram, office, processador, armazenamento, marca, licensas, status, criadoPor, criadoEm, editadoPor, editadoEm)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
  db.run(stmt, [
    c.cliente, c.unidade, c.codigo, c.hostname, c.ip, c.setor, c.sistema, c.antivirus, c.ram, c.office,
    c.processador, c.armazenamento, c.marca, c.licensas, c.status, c.criadoPor, c.criadoEm, c.editadoPor, c.editadoEm
  ], function(err) {
    if (err) {
      console.error('Erro ao inserir computador:', err.message);
      return res.status(500).json({ error: 'Erro ao salvar computador' });
    }
    res.json({ id: this.lastID });
  });
});

app.put('/api/computadores/:codigo', (req, res) => {
  const c = req.body;
  const stmt = `UPDATE computadores SET
    cliente = ?, unidade = ?, hostname = ?, ip = ?, setor = ?, sistema = ?, antivirus = ?, ram = ?, office = ?,
    processador = ?, armazenamento = ?, marca = ?, licensas = ?, status = ?, editadoPor = ?, editadoEm = ?
    WHERE codigo = ?`;
  db.run(stmt, [
    c.cliente, c.unidade, c.hostname, c.ip, c.setor, c.sistema, c.antivirus, c.ram, c.office,
    c.processador, c.armazenamento, c.marca, c.licensas, c.status, c.editadoPor, c.editadoEm,
    req.params.codigo
  ], function(err) {
    if (err) {
      console.error('Erro ao atualizar computador:', err.message);
      return res.status(500).json({ error: 'Erro ao atualizar computador' });
    }
    res.json({ changes: this.changes });
  });
});

app.delete('/api/computadores/:codigo', (req, res) => {
  db.run('DELETE FROM computadores WHERE codigo = ?', [req.params.codigo], function(err) {
    if (err) {
      console.error('Erro ao deletar computador:', err.message);
      return res.status(500).json({ error: 'Erro ao deletar computador' });
    }
    res.json({ changes: this.changes });
  });
});

// Servir frontend
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'), (err) => {
    if (err) {
      console.error('Erro ao servir index.html:', err);
      res.status(500).send('Erro interno do servidor');
    }
  });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor rodando em http://localhost:${PORT}`));