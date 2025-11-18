const express = require('express');
const cors = require('cors');
require('dotenv').config();

const vacinaRoutes = require('./src/routes/vacinaRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/vacinas', vacinaRoutes);

app.get('/', (req, res) => {
  res.json({ mensagem: 'API de Vacinas 🧪🐾' });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`API Vacinas rodando na porta ${PORT}`);
});
