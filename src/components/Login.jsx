import { useState } from 'react'

function Login({ onLogin }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (onLogin(password)) {
      setError('')
    } else {
      setError('Invalid password')
    }
  }

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>📈 Trading Tracker</h2>
        <p style={{textAlign: 'center', color: '#ccc', marginBottom: '2rem', fontSize: '0.9rem'}}>
          Enter your password to access your trading dashboard
        </p>
        <div className="form-group">
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            style={{color: 'white', background: '#1a1a2e'}}
            required
          />
          {error && <div className="error">{error}</div>}
        </div>
        <button type="submit" className="btn btn-primary" style={{width: '100%', padding: '1rem'}}>
          🚀 Access Dashboard
        </button>
        <div style={{marginTop: '1.5rem', fontSize: '0.8rem', color: '#999', textAlign: 'center'}}>
          <p>👤 Saurabh or Ritik? Use your personal password</p>
        </div>
      </form>
    </div>
  )
}

export default Login