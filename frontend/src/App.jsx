import { useState, useEffect } from 'react';
import { HiAcademicCap, HiPlus, HiArrowPath } from 'react-icons/hi2';
import { Toaster } from 'react-hot-toast';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';
import StatsBar from './components/StatsBar';
import { getStudents } from './api';
import './App.css';

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const res = await getStudents();
      setStudents(res.data.data);
    } catch (err) {
      console.error('Error fetching students:', err);
      setStudents([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleAddClick = () => {
    setEditingStudent(null);
    setShowForm(true);
  };

  const handleEditClick = (student) => {
    setEditingStudent(student);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingStudent(null);
  };

  const handleFormSuccess = () => {
    setShowForm(false);
    setEditingStudent(null);
    fetchStudents();
  };

  return (
    <div className="app">
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#1e293b',
            color: '#f1f5f9',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '12px',
            fontSize: '14px',
          },
          success: { iconTheme: { primary: '#10b981', secondary: '#f1f5f9' } },
          error: { iconTheme: { primary: '#ef4444', secondary: '#f1f5f9' } },
        }}
      />

      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <div className="header-left">
            <div className="logo-icon">
              <HiAcademicCap />
            </div>
            <div>
              <h1 className="header-title">Student Manager</h1>
              <p className="header-subtitle">Manage your students efficiently</p>
            </div>
          </div>
          <div className="header-actions">
            <button className="btn btn-ghost" onClick={fetchStudents} title="Refresh">
              <HiArrowPath className={loading ? 'spin' : ''} />
              <span>Refresh</span>
            </button>
            <button className="btn btn-primary" onClick={handleAddClick} id="add-student-btn">
              <HiPlus />
              <span>Add Student</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="app-main">
        <StatsBar students={students} loading={loading} />

        {showForm && (
          <div className="form-section animate-fade-in-up">
            <StudentForm
              student={editingStudent}
              onSuccess={handleFormSuccess}
              onCancel={handleFormClose}
            />
          </div>
        )}

        <StudentList
          students={students}
          loading={loading}
          onEdit={handleEditClick}
          onDelete={fetchStudents}
        />
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <p>Student Management System &copy; {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}

export default App;
