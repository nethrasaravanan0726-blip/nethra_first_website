import { useState } from 'react';
import './App.css';

// ============================================
// Login and Signup Form Component
// ============================================

function App() {
  const [mode, setMode] = useState('login');
  const [formData, setFormData] = useState({ fullName: '', email: '', password: '', confirmPassword: '' });
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userName, setUserName] = useState('Learner');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setFormData({ fullName: '', email: '', password: '', confirmPassword: '' });
    setMessage('');
    setIsError(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setMessage('');
    setIsError(false);

    if (!formData.email.trim() || !formData.password) {
      setIsError(true);
      setMessage('Please enter both email and password.');
      return;
    }

    if (mode === 'signup') {
      if (!formData.fullName.trim() || !formData.confirmPassword) {
        setIsError(true);
        setMessage('Please fill in all signup fields.');
        return;
      }

      if (formData.password !== formData.confirmPassword) {
        setIsError(true);
        setMessage('Passwords do not match.');
        return;
      }

      setMessage(`Signup successful! ${formData.fullName}, you can now log in.`);
      setMode('login');
      resetForm();
      return;
    }

    setUserName(formData.email.trim() || 'Learner');
    setIsAuthenticated(true);
    setMessage('');
    setFormData({ fullName: '', email: '', password: '', confirmPassword: '' });
  };

  return (
    <div className="App">
      {isAuthenticated ? (
        <div className="dashboard-page">
          <div className="dashboard-card">
            <div className="dashboard-header">
              <div>
                <h1>IT Job Training Dashboard</h1>
                <p>Welcome back, {userName}. This dashboard tracks your training progress, job readiness, and upcoming placement events.</p>
              </div>
              <button className="logout-button" type="button" onClick={() => { setIsAuthenticated(false); setMode('login'); resetForm(); setUserName('Learner'); setMessage(''); }}>
                Logout
              </button>
            </div>

            <div className="dashboard-summary">
              <div className="dashboard-stat">
                <span>Batch Progress</span>
                <strong>72%</strong>
                <p>On track for certification completion in 8 weeks.</p>
              </div>
              <div className="dashboard-stat">
                <span>Placement Rate</span>
                <strong>88%</strong>
                <p>Students placed in IT roles over the last 30 days.</p>
              </div>
              <div className="dashboard-stat">
                <span>Live Events</span>
                <strong>4</strong>
                <p>Webinars and workshops scheduled this month.</p>
              </div>
              <div className="dashboard-stat">
                <span>Support Pending</span>
                <strong>1</strong>
                <p>Mentor questions waiting for your response.</p>
              </div>
            </div>

            <div className="dashboard-grid">
              <section className="dashboard-panel">
                <h2>Active Programs</h2>
                <p>Full Stack Developer Bootcamp, Cloud Support, Data Analytics Essentials, Cybersecurity Fundamentals.</p>
              </section>

              <section className="dashboard-panel">
                <h2>Upcoming Sessions</h2>
                <p>Monday 10:00 AM — Resume Workshop; Wednesday 2:00 PM — Mock Interview; Friday 5:00 PM — Employer Meet & Greet.</p>
              </section>

              <section className="dashboard-panel">
                <h2>Placement Support</h2>
                <p>Interview prep, CV review, networking events, and employer connections are available now.</p>
              </section>
            </div>

            <div className="dashboard-section">
              <h2>Today’s action plan</h2>
              <div className="dashboard-actions">
                <div className="action-card">
                  <h3>Complete Module 3</h3>
                  <p>JavaScript fundamentals and React component labs.</p>
                </div>
                <div className="action-card">
                  <h3>Review Resume</h3>
                  <p>Update your work experience with the latest project details.</p>
                </div>
                <div className="action-card">
                  <h3>Practice Interview</h3>
                  <p>Prepare answers for behavioral and technical questions.</p>
                </div>
              </div>
            </div>

            <div className="dashboard-tiles">
              <div className="dashboard-tile">
                <h3>Courses Completed</h3>
                <p>4/6</p>
              </div>
              <div className="dashboard-tile">
                <h3>Live Classes</h3>
                <p>2 this week</p>
              </div>
              <div className="dashboard-tile">
                <h3>Support Tickets</h3>
                <p>1 open</p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className={`form-card ${mode === 'login' ? 'login-mode' : ''}`}>
          <div className="brand-block">
          <div className="brand-logo">IT Job Training</div>
          </div>

          <div className="form-header">
            <h2>{mode === 'login' ? 'Welcome back' : 'Create account'}</h2>
            <button className="toggle-button" type="button" onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); resetForm(); }}>
              {mode === 'login' ? 'Sign up' : 'Log in'}
            </button>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            {mode === 'signup' && (
              <label className="form-label">
                Full name
                <input
                  className="form-input"
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Jane Doe"
                />
              </label>
            )}

            <label className="form-label">
              Email address
              <input
                className="form-input"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="jane@example.com"
                required
              />
            </label>

            <label className="form-label">
              Password
              <input
                className="form-input"
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
              />
            </label>

            {mode === 'signup' && (
              <label className="form-label">
                Confirm password
                <input
                  className="form-input"
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Repeat password"
                  required
                />
              </label>
            )}

            <button className="submit-button" type="submit">
              {mode === 'login' ? 'Log in' : 'Sign up'}
            </button>

            {message && (
              <div className="form-message" style={{ background: isError ? 'rgba(244, 67, 54, 0.15)' : 'rgba(33, 150, 243, 0.15)', color: isError ? '#EF5350' : '#64B5F6', borderLeftColor: isError ? '#F44336' : '#2196F3' }}>
                {message}
              </div>
            )}
          </form>
        </div>
      )}
    </div>
  );
}

export default App;
