const express = require('express');
const { body, validationResult } = require('express-validator');

module.exports = (models) => {
  const router = express.Router();
  const { Appointment, Patient } = models;

  // ------------- Validators -------------
  const appointmentValidators = [
    body('date').isISO8601().withMessage('Data inválida'),
    body('time').matches(/^\d{2}:\d{2}/).withMessage('Hora inválida'),
    body('patientId').isInt().withMessage('patientId deve ser inteiro'),
    body('confirmed').optional().isBoolean(),
  ];

  // List all appointments (optionally with confirmation filter)
  router.get('/', async (req, res) => {
    const where = {};
    if (req.query.confirmed) {
      where.confirmed = req.query.confirmed === 'true';
    }
    const appointments = await Appointment.findAll({
      where,
      include: [{ model: Patient, as: 'patient' }],
    });
    res.json(appointments);
  });

  // Get appointment by id
  router.get('/:id', async (req, res) => {
    const appointment = await Appointment.findByPk(req.params.id, {
      include: [{ model: Patient, as: 'patient' }],
    });
    if (!appointment) return res.status(404).json({ error: 'Not found' });
    res.json(appointment);
  });

  // Create appointment
  router.post('/', appointmentValidators, async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(422).json({ errors: errors.array() });

    try {
      const appointment = await Appointment.create(req.body);
      res.status(201).json(appointment);
    } catch (e) {
      res.status(400).json({ error: e.message });
    }
  });

  // Update appointment (confirmation etc.)
  router.put('/:id', appointmentValidators, async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(422).json({ errors: errors.array() });

    const appointment = await Appointment.findByPk(req.params.id);
    if (!appointment) return res.status(404).json({ error: 'Not found' });
    try {
      await appointment.update(req.body);
      res.json(appointment);
    } catch (e) {
      res.status(400).json({ error: e.message });
    }
  });

  // Delete appointment
  router.delete('/:id', async (req, res) => {
    const appointment = await Appointment.findByPk(req.params.id);
    if (!appointment) return res.status(404).json({ error: 'Not found' });
    await appointment.destroy();
    res.json({ message: 'Deleted' });
  });

  return router;
};