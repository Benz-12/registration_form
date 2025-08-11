import React, { useState } from 'react';

const departments = [
  'Computer Science',
  'Electrical',
  'Mechanical',
  'Civil',
  'Chemical',
  'Information Technology',
  'Biotechnology'
];

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePhone(phone) {
  return /^\d{10}$/.test(phone);
}

export default function RegistrationForm() {
  const [form, setForm] = useState({
    name: '',
    dob: '',
    email: '',
    phone: '',
    dept: ''
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.dob) newErrors.dob = 'Date of birth is required';
    if (!form.email) newErrors.email = 'Email is required';
    else if (!validateEmail(form.email)) newErrors.email = 'Invalid email';
    if (!form.phone) newErrors.phone = 'Phone number is required';
    else if (!validatePhone(form.phone)) newErrors.phone = 'Enter 10 digit number';
    if (!form.dept) newErrors.dept = 'Please select a department';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    // For demo: store to localStorage and show success
    const submissions = JSON.parse(localStorage.getItem('registrations') || '[]');
    submissions.push({ ...form, submittedAt: new Date().toISOString() });
    localStorage.setItem('registrations', JSON.stringify(submissions));
    setSubmitted(true);
    setForm({ name: '', dob: '', email: '', phone: '', dept: '' });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="registration-card">
      <div className="header">
        <div>
          <h1>Register</h1>
          <p className="muted">Join us — fill in your details below</p>
        </div>
        <div className="avatar">RF</div>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="grid">
          <label className="field">
            <span>Name</span>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your full name"
            />
            {errors.name && <small className="error">{errors.name}</small>}
          </label>

          <label className="field">
            <span>Date of Birth</span>
            <input
              type="date"
              name="dob"
              value={form.dob}
              onChange={handleChange}
            />
            {errors.dob && <small className="error">{errors.dob}</small>}
          </label>

          <label className="field">
            <span>Email</span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="name@example.com"
            />
            {errors.email && <small className="error">{errors.email}</small>}
          </label>

          <label className="field">
            <span>Phone Number</span>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="10-digit phone number"
            />
            {errors.phone && <small className="error">{errors.phone}</small>}
          </label>

          <label className="field full">
            <span>Department</span>
            <select name="dept" value={form.dept} onChange={handleChange}>
              <option value="">Select Department</option>
              {departments.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
            {errors.dept && <small className="error">{errors.dept}</small>}
          </label>
        </div>

        <div className="actions">
          <button type="submit" className="primary">Register</button>
          <button type="button" className="ghost" onClick={() => {
            setForm({ name: '', dob: '', email: '', phone: '', dept: '' });
            setErrors({});
          }}>Reset</button>
        </div>

        {submitted && <div className="toast">Registration saved ✅</div>}
      </form>

      <div className="note">
        Tip: Submissions are saved locally in your browser (localStorage). Use the browser console to inspect <code>registrations</code> key.
      </div>
    </div>
  );
}
