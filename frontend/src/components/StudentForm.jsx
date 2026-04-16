import { useState, useEffect } from 'react';
import { HiCheck, HiXMark, HiUser, HiEnvelope, HiBookOpen, HiChartBar } from 'react-icons/hi2';
import toast from 'react-hot-toast';
import { createStudent, updateStudent } from '../api';
import './StudentForm.css';

function StudentForm({ student, onSuccess, onCancel }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    course: '',
    marks: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const isEditing = !!student;

  useEffect(() => {
    if (student) {
      setForm({
        name: student.name || '',
        email: student.email || '',
        course: student.course || '',
        marks: student.marks?.toString() || '',
      });
    }
  }, [student]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!form.name.trim() || !form.email.trim() || !form.course.trim() || form.marks === '') {
      toast.error('Please fill in all fields');
      return;
    }

    const marks = Number(form.marks);
    if (isNaN(marks) || marks < 0 || marks > 100) {
      toast.error('Marks must be between 0 and 100');
      return;
    }

    setSubmitting(true);
    try {
      const payload = { ...form, marks };
      if (isEditing) {
        await updateStudent(student._id, payload);
        toast.success('Student updated successfully!');
      } else {
        await createStudent(payload);
        toast.success('Student added successfully!');
      }
      onSuccess();
    } catch (err) {
      const msg = err.response?.data?.message || 'Something went wrong';
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="student-form-card">
      <div className="form-header">
        <h2>{isEditing ? '✏️ Edit Student' : '➕ Add New Student'}</h2>
        <p className="form-description">
          {isEditing ? 'Update student details below' : 'Fill in the details to add a new student'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="student-form" id="student-form">
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="name">
              <HiUser className="label-icon" /> Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Enter student name"
              value={form.name}
              onChange={handleChange}
              required
              autoFocus
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">
              <HiEnvelope className="label-icon" /> Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="student@example.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="course">
              <HiBookOpen className="label-icon" /> Course
            </label>
            <input
              id="course"
              name="course"
              type="text"
              placeholder="e.g. Computer Science"
              value={form.course}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="marks">
              <HiChartBar className="label-icon" /> Marks
            </label>
            <input
              id="marks"
              name="marks"
              type="number"
              placeholder="0 - 100"
              min="0"
              max="100"
              value={form.marks}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="button" className="btn btn-ghost" onClick={onCancel} disabled={submitting}>
            <HiXMark /> Cancel
          </button>
          <button type="submit" className="btn btn-success" disabled={submitting} id="submit-student-btn">
            <HiCheck />
            {submitting ? 'Saving...' : isEditing ? 'Update Student' : 'Add Student'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default StudentForm;
