import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import api from '../api';

export default function ConfirmationPage() {
  const { id } = useParams();
  const [status, setStatus] = useState('');

  useEffect(() => {
    api.put(`/appointments/${id}`, { confirmed: true }).then(() => setStatus('Presença confirmada!'));
  }, [id]);

  return (
    <div className="container mt-4 text-center">
      <h2>{status || 'Confirmando...'}</h2>
    </div>
  );
}