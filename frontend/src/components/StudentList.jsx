import { useState } from 'react';
import { HiPencilSquare, HiTrash, HiEnvelope, HiBookOpen, HiExclamationTriangle } from 'react-icons/hi2';
import toast from 'react-hot-toast';
import { deleteStudent } from '../api';
import './StudentList.css';

function getGrade(marks) {
  if (marks >= 90) return { grade: 'A+', color: '#10b981' };
  if (marks >= 80) return { grade: 'A', color: '#22d3ee' };
  if (marks >= 70) return { grade: 'B', color: '#6366f1' };
  if (marks >= 60) return { grade: 'C', color: '#f59e0b' };
  if (marks >= 50) return { grade: 'D', color: '#fb923c' };
  return { grade: 'F', color: '#ef4444' };
}

function getInitials(name) {
  return name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

function StudentList({ students, loading, onEdit, onDelete }) {
  const [deletingId, setDeletingId] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const handleDelete = async (id, name) => {
    setDeletingId(id);
    try {
      await deleteStudent(id);
      toast.success(`${name} deleted successfully`);
      onDelete();
    } catch (err) {
      toast.error('Failed to delete student');
    } finally {
      setDeletingId(null);
      setConfirmDeleteId(null);
    }
  };

  if (loading) {
    return (
      <div className="student-list-section">
        <h2 className="section-title">Student Directory</h2>
        <div className="student-grid">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="student-card skeleton-student">
              <div className="skeleton-avatar"></div>
              <div className="skeleton-info">
                <div className="skeleton-line w70"></div>
                <div className="skeleton-line w50"></div>
                <div className="skeleton-line w40"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (students.length === 0) {
    return (
      <div className="student-list-section">
        <h2 className="section-title">Student Directory</h2>
        <div className="empty-state">
          <div className="empty-icon">🎓</div>
          <h3>No Students Yet</h3>
          <p>Click "Add Student" to get started</p>
        </div>
      </div>
    );
  }

  return (
    <div className="student-list-section">
      <h2 className="section-title">
        Student Directory
        <span className="student-count">{students.length} students</span>
      </h2>
      <div className="student-grid">
        {students.map((student, index) => {
          const { grade, color } = getGrade(student.marks);
          const isConfirming = confirmDeleteId === student._id;

          return (
            <div
              key={student._id}
              className="student-card"
              style={{ animationDelay: `${index * 0.05}s`, '--grade-color': color }}
              id={`student-card-${student._id}`}
            >
              {/* Avatar & Name */}
              <div className="card-top">
                <div
                  className="avatar"
                  style={{ background: `linear-gradient(135deg, ${color}88, ${color}44)` }}
                >
                  {getInitials(student.name)}
                </div>
                <div className="card-identity">
                  <h3 className="student-name">{student.name}</h3>
                  <span className="student-email">
                    <HiEnvelope /> {student.email}
                  </span>
                </div>
                <div className="grade-badge" style={{ background: `${color}22`, color: color }}>
                  {grade}
                </div>
              </div>

              {/* Details */}
              <div className="card-details">
                <div className="detail-item">
                  <HiBookOpen className="detail-icon" />
                  <span>{student.course}</span>
                </div>
                <div className="detail-item">
                  <div className="marks-bar-container">
                    <div className="marks-bar">
                      <div
                        className="marks-fill"
                        style={{ width: `${student.marks}%`, background: color }}
                      ></div>
                    </div>
                    <span className="marks-text" style={{ color }}>
                      {student.marks}/100
                    </span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="card-actions">
                {isConfirming ? (
                  <div className="confirm-delete">
                    <span className="confirm-text">
                      <HiExclamationTriangle /> Delete?
                    </span>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(student._id, student.name)}
                      disabled={deletingId === student._id}
                    >
                      {deletingId === student._id ? 'Deleting...' : 'Yes'}
                    </button>
                    <button
                      className="btn btn-ghost btn-sm"
                      onClick={() => setConfirmDeleteId(null)}
                    >
                      No
                    </button>
                  </div>
                ) : (
                  <>
                    <button className="btn btn-ghost btn-sm" onClick={() => onEdit(student)}>
                      <HiPencilSquare /> Edit
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => setConfirmDeleteId(student._id)}
                    >
                      <HiTrash /> Delete
                    </button>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default StudentList;
