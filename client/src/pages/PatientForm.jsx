import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api';

export default function PatientForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);
  const [form, setForm] = useState({ name: '', age: '', phone: '' });

  useEffect(() => {
    if (isEdit) {
      // Busca dados do paciente para edição
      api.get(`/patients/${id}`).then((res) => setForm(res.data));
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isEdit) {
      await api.put(`/patients/${id}`, form);
    } else {
      await api.post('/patients', form);
    }
    navigate('/patients');
  };

  return (
    <div className="container mt-4">
      <h2>{isEdit ? 'Editar Paciente' : 'Novo Paciente'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Nome</label>
          <input
            name="name"
            className="form-control"
            required
            value={form.name}
            onChange={handleChange}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Idade</label>
          <input
            name="age"
            type="number"
            className="form-control"
            value={form.age}
            onChange={handleChange}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Telefone</label>
          <input
            name="phone"
            className="form-control"
            required
            value={form.phone}
            onChange={handleChange}
          />
        </div>
        <button className="btn btn-primary">
          {isEdit ? 'Atualizar' : 'Salvar'}
        </button>
      </form>
    </div>
  );
}