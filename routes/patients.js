const express = require('express');
const { body, validationResult } = require('express-validator');

module.exports = (models) => {
  const router = express.Router();
  const { Patient } = models;

  // ---------------- Validators ----------------
  const patientValidators = [
    body('name').isString().trim().notEmpty().withMessage('Nome é obrigatório'),
    body('phone').isString().trim().notEmpty().withMessage('Telefone é obrigatório'),
    body('age').optional({ checkFalsy: true }).isInt({ min: 0 }).withMessage('Idade deve ser número inteiro positivo'),
  ];

  // ---------------- Rotas ----------------

  // Lista todos os pacientes
  router.get('/', async (req, res) => {
    const patients = await Patient.findAll();
    res.json(patients);
  });

  // Busca paciente por id
  router.get('/:id', async (req, res) => {
    const patient = await Patient.findByPk(req.params.id);
    if (!patient) return res.status(404).json({ error: 'Not found' });
    res.json(patient);
  });

  // Cria paciente
  router.post('/', patientValidators, async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(422).json({ errors: errors.array() });

    try {
      const patient = await Patient.create(req.body);
      res.status(201).json(patient);
    } catch (e) {
      res.status(400).json({ error: e.message });
    }
  });

  // Atualiza paciente
  router.put('/:id', patientValidators, async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(422).json({ errors: errors.array() });

    const patient = await Patient.findByPk(req.params.id);
    if (!patient) return res.status(404).json({ error: 'Not found' });

    try {
      await patient.update(req.body);
      res.json(patient);
    } catch (e) {
      res.status(400).json({ error: e.message });
    }
  });

  // Remove paciente
  router.delete('/:id', async (req, res) => {
    const patient = await Patient.findByPk(req.params.id);
    if (!patient) return res.status(404).json({ error: 'Not found' });
    await patient.destroy();
    res.json({ message: 'Deleted' });
  });

  return router;
};