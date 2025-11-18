import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { useParams } from 'react-router-dom';

export default function AppointmentForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [patients, setPatients] = useState([]);
  const [form, setForm] = useState({ patientId: '', date: '', time: '', observations: '' });
  const isEdit = Boolean(id);

  useEffect(() => {
    api.get('/patients').then(res => setPatients(res.data));
    if (isEdit) {
      api.get(`/appointments/${id}`).then(res => {
        const { patientId, date, time, observations } = res.data;
        setForm({ patientId, date, time, observations: observations || '' });
      });
    }
  }, [id]);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    if (isEdit) {
      await api.put(`/appointments/${id}`, form);
    } else {
      await api.post('/appointments', form);
    }
    navigate('/appointments');
  };

  return (
    <div className="container mt-4">
      <h2>{isEdit ? 'Editar Consulta' : 'Nova Consulta'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Paciente</label>
          <select name="patientId" className="form-select" required value={form.patientId} onChange={handleChange}>
            <option value="">Selecione</option>
            {patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        </div>
        <div className="mb-3">
          <label className="form-label">Data</label>
          <input type="date" name="date" className="form-control" required value={form.date} onChange={handleChange} />
        </div>
        <div className="mb-3">
          <label className="form-label">Hora</label>
          <input type="time" name="time" className="form-control" required value={form.time} onChange={handleChange} />
        </div>
        <div className="mb-3">
          <label className="form-label">Observações</label>
          <textarea name="observations" className="form-control" value={form.observations} onChange={handleChange} />
        </div>
        <button className="btn btn-primary">{isEdit ? 'Atualizar' : 'Agendar'}</button>
      </form>
    </div>
  );
}