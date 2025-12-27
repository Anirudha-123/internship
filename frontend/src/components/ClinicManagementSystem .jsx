import { useState } from 'react';
import { Calendar, Users, UserCheck, FileText, Plus, Search, Clock, Phone, Mail } from 'lucide-react';

const ClinicManagementSystem = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [patients, setPatients] = useState([
    { id: 1, name: 'John Smith', age: 35, phone: '123-456-7890', email: 'john@email.com', lastVisit: '2024-12-20' },
    { id: 2, name: 'Sarah Johnson', age: 28, phone: '123-456-7891', email: 'sarah@email.com', lastVisit: '2024-12-22' }
  ]);
  
  const [appointments, setAppointments] = useState([
    { id: 1, patientName: 'John Smith', doctor: 'Dr. Williams', date: '2024-12-28', time: '10:00 AM', status: 'Scheduled' },
    { id: 2, patientName: 'Sarah Johnson', doctor: 'Dr. Davis', date: '2024-12-28', time: '02:00 PM', status: 'Scheduled' }
  ]);

  const [doctors] = useState([
    { id: 1, name: 'Dr. Williams', specialty: 'General Physician', available: true },
    { id: 2, name: 'Dr. Davis', specialty: 'Cardiologist', available: true },
    { id: 3, name: 'Dr. Brown', specialty: 'Pediatrician', available: false }
  ]);

  const [newPatient, setNewPatient] = useState({
    name: '', age: '', phone: '', email: ''
  });

  const [newAppointment, setNewAppointment] = useState({
    patientName: '', doctor: '', date: '', time: ''
  });

  const [searchTerm, setSearchTerm] = useState('');

  const handleAddPatient = () => {
    if (newPatient.name && newPatient.age && newPatient.phone) {
      setPatients([...patients, {
        id: Date.now(),
        ...newPatient,
        lastVisit: new Date().toISOString().split('T')[0]
      }]);
      setNewPatient({ name: '', age: '', phone: '', email: '' });
    }
  };

  const handleAddAppointment = () => {
    if (newAppointment.patientName && newAppointment.doctor && newAppointment.date && newAppointment.time) {
      setAppointments([...appointments, {
        id: Date.now(),
        ...newAppointment,
        status: 'Scheduled'
      }]);
      setNewAppointment({ patientName: '', doctor: '', date: '', time: '' });
    }
  };

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const todayAppointments = appointments.filter(apt => 
    apt.date === new Date().toISOString().split('T')[0]
  );

  return (
    <div className="min-vh-100 bg-light">
      {/* Header */}
      <div className="bg-primary text-white py-3 shadow">
        <div className="container">
          <h3 className="mb-0">🏥 Clinic Management System</h3>
        </div>
      </div>

      <div className="bg-white border-bottom shadow-sm">
        <div className="container">
          <div className="d-flex gap-0">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: <FileText size={18} /> },
              { id: 'patients', label: 'Patients', icon: <Users size={18} /> },
              { id: 'appointments', label: 'Appointments', icon: <Calendar size={18} /> },
              { id: 'doctors', label: 'Doctors', icon: <UserCheck size={18} /> }
            ].map(tab => (
              <button
                key={tab.id}
                className={`btn border-0 rounded-0 px-4 py-3 d-flex align-items-center gap-2 ${
                  activeTab === tab.id ? 'border-bottom border-primary border-3 text-primary' : 'text-muted'
                }`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.icon}
                <span className="fw-semibold">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container py-4">
        {activeTab === 'dashboard' && (
          <div>
            <h4 className="mb-4">Dashboard Overview</h4>
            <div className="row g-4 mb-4">
              <div className="col-md-3">
                <div className="card bg-primary text-white shadow">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <h6 className="mb-1">Total Patients</h6>
                        <h2 className="mb-0">{patients.length}</h2>
                      </div>
                      <Users size={40} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-3">
                <div className="card bg-success text-white shadow">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <h6 className="mb-1">Today's Appointments</h6>
                        <h2 className="mb-0">{todayAppointments.length}</h2>
                      </div>
                      <Calendar size={40} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-3">
                <div className="card bg-info text-white shadow">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <h6 className="mb-1">Total Doctors</h6>
                        <h2 className="mb-0">{doctors.length}</h2>
                      </div>
                      <UserCheck size={40} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-3">
                <div className="card bg-warning text-white shadow">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <h6 className="mb-1">Total Appointments</h6>
                        <h2 className="mb-0">{appointments.length}</h2>
                      </div>
                      <FileText size={40} />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="card shadow">
              <div className="card-header bg-white">
                <h5 className="mb-0">Today's Appointments</h5>
              </div>
              <div className="card-body">
                {todayAppointments.length > 0 ? (
                  <div className="table-responsive">
                    <table className="table table-hover">
                      <thead>
                        <tr>
                          <th>Patient</th>
                          <th>Doctor</th>
                          <th>Time</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {todayAppointments.map(apt => (
                          <tr key={apt.id}>
                            <td>{apt.patientName}</td>
                            <td>{apt.doctor}</td>
                            <td>{apt.time}</td>
                            <td><span className="badge bg-success">{apt.status}</span></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className="text-muted mb-0">No appointments scheduled for today</p>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'patients' && (
          <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h4 className="mb-0">Patient Records</h4>
              <button className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#addPatientModal">
                <Plus size={18} className="me-2" />
                Add Patient
              </button>
            </div>

            <div className="card shadow mb-4">
              <div className="card-body">
                <div className="input-group">
                  <span className="input-group-text bg-white">
                    <Search size={18} />
                  </span>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Search patients..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="row g-3">
              {filteredPatients.map(patient => (
                <div key={patient.id} className="col-md-6">
                  <div className="card shadow-sm">
                    <div className="card-body">
                      <h5 className="card-title">{patient.name}</h5>
                      <p className="text-muted mb-2">Age: {patient.age} years</p>
                      <div className="d-flex align-items-center gap-2 mb-2">
                        <Phone size={16} />
                        <span>{patient.phone}</span>
                      </div>
                      <div className="d-flex align-items-center gap-2 mb-2">
                        <Mail size={16} />
                        <span>{patient.email}</span>
                      </div>
                      <small className="text-muted">Last Visit: {patient.lastVisit}</small>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="modal fade" id="addPatientModal" tabIndex="-1">
              <div className="modal-dialog">
                <div className="modal-content">
                  <div className="modal-header">
                    <h5 className="modal-title">Add New Patient</h5>
                    <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                  </div>
                  <div className="modal-body">
                    <div className="mb-3">
                      <label className="form-label">Name</label>
                      <input
                        type="text"
                        className="form-control"
                        value={newPatient.name}
                        onChange={(e) => setNewPatient({...newPatient, name: e.target.value})}
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Age</label>
                      <input
                        type="number"
                        className="form-control"
                        value={newPatient.age}
                        onChange={(e) => setNewPatient({...newPatient, age: e.target.value})}
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Phone</label>
                      <input
                        type="tel"
                        className="form-control"
                        value={newPatient.phone}
                        onChange={(e) => setNewPatient({...newPatient, phone: e.target.value})}
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Email</label>
                      <input
                        type="email"
                        className="form-control"
                        value={newPatient.email}
                        onChange={(e) => setNewPatient({...newPatient, email: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="modal-footer">
                    <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    <button type="button" className="btn btn-primary" onClick={handleAddPatient} data-bs-dismiss="modal">
                      Add Patient
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'appointments' && (
          <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h4 className="mb-0">Appointments</h4>
            </div>

            <div className="row g-4">
              <div className="col-md-5">
                <div className="card shadow">
                  <div className="card-header bg-primary text-white">
                    <h5 className="mb-0">Book New Appointment</h5>
                  </div>
                  <div className="card-body">
                    <div className="mb-3">
                      <label className="form-label">Patient Name</label>
                      <input
                        type="text"
                        className="form-control"
                        value={newAppointment.patientName}
                        onChange={(e) => setNewAppointment({...newAppointment, patientName: e.target.value})}
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Doctor</label>
                      <select
                        className="form-select"
                        value={newAppointment.doctor}
                        onChange={(e) => setNewAppointment({...newAppointment, doctor: e.target.value})}
                      >
                        <option value="">Select Doctor</option>
                        {doctors.map(doc => (
                          <option key={doc.id} value={doc.name}>{doc.name} - {doc.specialty}</option>
                        ))}
                      </select>
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Date</label>
                      <input
                        type="date"
                        className="form-control"
                        value={newAppointment.date}
                        onChange={(e) => setNewAppointment({...newAppointment, date: e.target.value})}
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Time</label>
                      <input
                        type="time"
                        className="form-control"
                        value={newAppointment.time}
                        onChange={(e) => setNewAppointment({...newAppointment, time: e.target.value})}
                      />
                    </div>
                    <button className="btn btn-primary w-100" onClick={handleAddAppointment}>
                      Book Appointment
                    </button>
                  </div>
                </div>
              </div>

              <div className="col-md-7">
                <div className="card shadow">
                  <div className="card-header bg-white">
                    <h5 className="mb-0">All Appointments</h5>
                  </div>
                  <div className="card-body">
                    <div className="table-responsive">
                      <table className="table table-hover">
                        <thead>
                          <tr>
                            <th>Patient</th>
                            <th>Doctor</th>
                            <th>Date</th>
                            <th>Time</th>
                            <th>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {appointments.map(apt => (
                            <tr key={apt.id}>
                              <td>{apt.patientName}</td>
                              <td>{apt.doctor}</td>
                              <td>{apt.date}</td>
                              <td>{apt.time}</td>
                              <td><span className="badge bg-success">{apt.status}</span></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'doctors' && (
          <div>
            <h4 className="mb-4">Doctors List</h4>
            <div className="row g-3">
              {doctors.map(doctor => (
                <div key={doctor.id} className="col-md-4">
                  <div className="card shadow-sm">
                    <div className="card-body">
                      <div className="d-flex justify-content-between align-items-start mb-3">
                        <div>
                          <h5 className="card-title mb-1">{doctor.name}</h5>
                          <p className="text-muted mb-0">{doctor.specialty}</p>
                        </div>
                        <span className={`badge ${doctor.available ? 'bg-success' : 'bg-secondary'}`}>
                          {doctor.available ? 'Available' : 'Unavailable'}
                        </span>
                      </div>
                      <button className="btn btn-outline-primary btn-sm w-100">
                        View Schedule
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ClinicManagementSystem;