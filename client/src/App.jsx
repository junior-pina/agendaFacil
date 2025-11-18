import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Routes, Route, Link } from 'react-router-dom'
import PatientList from './pages/PatientList'
import PatientForm from './pages/PatientForm'
import AppointmentList from './pages/AppointmentList'
import AppointmentForm from './pages/AppointmentForm'
import ConfirmationPage from './pages/ConfirmationPage'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-light bg-light">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">AgendaFácil</Link>
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item"><Link className="nav-link" to="/patients">Pacientes</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/appointments">Agenda</Link></li>
            </ul>
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<AppointmentList />} />
        <Route path="/patients" element={<PatientList />} />
        <Route path="/patients/new" element={<PatientForm />} />
         <Route path="/patients/:id/edit" element={<PatientForm />} />
        <Route path="/appointments" element={<AppointmentList />} />
        <Route path="/appointments/new" element={<AppointmentForm />} />
        <Route path="/appointments/:id/edit" element={<AppointmentForm />} />
        <Route path="/confirm/:id" element={<ConfirmationPage />} />
      </Routes>
    </>
  )
}

export default App
