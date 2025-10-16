import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { api } from '../api'

export default function Signup(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const nav = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    setErr('')
    try {
      const { data } = await api.post('/auth/signup', { email, password })
      localStorage.setItem('token', data.token)
      nav('/')
    } catch (e) {
      setErr(e.response?.data?.error || 'Signup failed')
    }
  }

  return (
    <div className="auth-container">
      <div className="card auth-card">
        <h2>🌍 Travel Expense AI</h2>
        <h3 style={{textAlign: 'center', fontSize: '16px', marginBottom: '24px', color: '#94a3b8'}}>Create your account</h3>
        {err && <div className="error">{err}</div>}
        <form onSubmit={submit}>
          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="Enter your email" value={email} onChange={e=>setEmail(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input placeholder="Choose a password (min 6 characters)" type="password" value={password} onChange={e=>setPassword(e.target.value)} required minLength={6} />
          </div>
          <button type="submit" style={{width: '100%', marginTop: '8px'}}>Create Account</button>
        </form>
        <div className="auth-footer">
          Already have an account? <Link to="/login">Login</Link>
        </div>
      </div>
    </div>
  )
}
