import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { api } from '../api'

export default function Login(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const nav = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    setErr('')
    try {
      const { data } = await api.post('/auth/login', { email, password })
      localStorage.setItem('token', data.token)
      nav('/')
    } catch (e) {
      setErr(e.response?.data?.error || 'Login failed')
    }
  }

  return (
    <div className="auth-container">
      <div className="card auth-card">
        <h2>🌍 Travel Expense AI</h2>
        <h3 style={{textAlign: 'center', fontSize: '16px', marginBottom: '24px', color: '#94a3b8'}}>Login to your account</h3>
        {err && <div className="error">{err}</div>}
        <form onSubmit={submit}>
          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="Enter your email" value={email} onChange={e=>setEmail(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input placeholder="Enter your password" type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
          </div>
          <button type="submit" style={{width: '100%', marginTop: '8px'}}>Login</button>
        </form>
        <div className="auth-footer">
          Don't have an account? <Link to="/signup">Sign up</Link>
        </div>
      </div>
    </div>
  )
}
