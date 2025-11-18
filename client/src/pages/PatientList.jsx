import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

export default function PatientList() {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    api.get('/patients').then((res) => setPatients(res.data));
  }, []);

  return (
    <div className="container mt-4">
      <h2>Pacientes</h2>
      <Link to="/patients/new" className="btn btn-primary mb-3">Novo Paciente</Link>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Idade</th>
            <th>Telefone</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {patients.map(p => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.age}</td>
              <td>{p.phone}</td>
              <td>
                <Link to={`/patients/${p.id}/edit`} className="btn btn-sm btn-secondary me-2">Editar</Link>
                <button className="btn btn-sm btn-danger" onClick={async () => { await api.delete(`/patients/${p.id}`); setPatients(patients.filter(pt => pt.id !== p.id)); }}>Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}