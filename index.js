// index.js
const express = require('express');
const cors = require('cors');

const app = express();
app.use(express.json());

// Configuração do CORS: permitir apenas parceiros autorizados
app.use(cors({
  origin: ['https://app.parceiro1.com', 'https://app.parceiro2.com'], // domínios permitidos
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Servir arquivos estáticos da pasta 'public'
app.use(express.static('public'));

// Lista inicial de reservas
let reservas = [
  { id: 1, destino: "São Paulo", preco: 450 },
  { id: 2, destino: "Rio de Janeiro", preco: 350 }
];

// Rota GET - listar todas as reservas
app.get('/reservas', (req, res) => {
  res.json(reservas);
});

// Rota POST - criar nova reserva
app.post('/reservas', (req, res) => {
  const novaReserva = {
    id: reservas.length ? reservas[reservas.length - 1].id + 1 : 1, // gera ID automático
    destino: req.body.destino,
    preco: req.body.preco
  };
  reservas.push(novaReserva);
  res.status(201).json({
    mensagem: "Reserva criada com sucesso!",
    reserva: novaReserva
  });
});

// Rota DELETE - remover reserva por ID
app.delete('/reservas/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = reservas.findIndex(r => r.id === id);

  if (index === -1) {
    return res.status(404).json({ mensagem: "Reserva não encontrada" });
  }

  const reservaRemovida = reservas.splice(index, 1)[0];
  res.json({
    mensagem: "Reserva removida com sucesso!",
    reserva: reservaRemovida
  });
});

// Inicia o servidor
app.listen(3000, () => {
  console.log("🚀 API de passagens rodando na porta 3000");
});
