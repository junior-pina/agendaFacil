const express = require('express');
const { Sequelize } = require('sequelize');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;

// ----- Middlewares de segurança -----
app.use(helmet()); // adiciona vários headers de proteção

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 200, // máx 200 req por IP por janela
});
app.use(limiter);

// CORS restrito: em prod, troque para seu domínio
app.use(cors({ origin: ['http://localhost:5173'], credentials: true }));

app.use(express.json());

// Initialize Sequelize with SQLite
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: 'database.sqlite',
});

// Load models
const models = {
  Patient: require('./models/patient')(sequelize),
  Appointment: require('./models/appointment')(sequelize),
};

// Set up associations
Object.values(models).forEach((model) => {
  if (model.associate) model.associate(models);
});

// Sync database
sequelize.sync().then(() => {
  console.log('Database synced');
});

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'AgendaFácil backend online' });
});

// Rotas com validação de entrada
app.use('/api/patients', require('./routes/patients')(models));
app.use('/api/appointments', require('./routes/appointments')(models));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});