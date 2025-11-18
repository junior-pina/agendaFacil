import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import { useNavigate } from 'react-router-dom';

export default function AppointmentList() {
  const [appointments, setAppointments] = useState([]);
  const navigate = useNavigate();

  const fetchData = () => {
    api.get('/appointments').then(res => {
      const sorted = res.data.sort((a, b) => {
        const dateA = new Date(`${a.date}T${a.time}`);
        const dateB = new Date(`${b.date}T${b.time}`);
        return dateA - dateB;
      });
      setAppointments(sorted);
    });
  };

  useEffect(() => {
    fetchData();
  }, []);

  const confirmAppointment = async (id) => {
    await api.put(`/appointments/${id}`, { confirmed: true });
    fetchData();
  };

  const deleteAppointment = async (id) => {
    if (confirm('Cancelar esta consulta?')) {
      await api.delete(`/appointments/${id}`);
      fetchData();
    }
  };

  return (
    <div className="container mt-4">
      <h2>Agenda</h2>
      <Link to="/appointments/new" className="btn btn-primary mb-3">Nova Consulta</Link>
      <table className="table">
        <thead>
          <tr>
            <th>Data</th>
            <th>Hora</th>
            <th>Paciente</th>
            <th>Status</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {appointments.map(a => (
            <tr key={a.id}>
              <td>{a.date}</td>
              <td>{a.time}</td>
              <td>{a.patient?.name}</td>
              <td>{a.confirmed ? 'Confirmada' : 'Pendente'}</td>
              <td>
                {!a.confirmed && (
                  <button className="btn btn-sm btn-success me-1" onClick={() => confirmAppointment(a.id)}>Confirmar</button>
                )}
                <button className="btn btn-sm btn-secondary me-1" onClick={() => navigate(`/appointments/${a.id}/edit`)}>Editar</button>
                <button className="btn btn-sm btn-danger" onClick={() => deleteAppointment(a.id)}>Cancelar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}