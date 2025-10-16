import React from 'react'
import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'
import Home from './pages/Home.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Profile from './pages/Profile.jsx'
import About from './pages/About.jsx'
import './styles.css'

function Nav() {
  const nav = useNavigate()
  const token = localStorage.getItem('token')
  const logout = () => { localStorage.removeItem('token'); nav('/login') }
  return (
    <nav className="nav">
      <Link to="/" className="nav-brand">
        <svg className="nav-logo" viewBox="0 0 100 100" width="32" height="32">
          <defs>
            <linearGradient id="navLogoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{stopColor: '#fbbf24', stopOpacity: 1}} />
              <stop offset="50%" style={{stopColor: '#10b981', stopOpacity: 1}} />
              <stop offset="100%" style={{stopColor: '#6366f1', stopOpacity: 1}} />
            </linearGradient>
          </defs>
          <path d="M50 10 C30 10, 15 25, 15 45 C15 65, 50 90, 50 90 C50 90, 85 65, 85 45 C85 25, 70 10, 50 10 Z" 
                fill="none" stroke="url(#navLogoGradient)" strokeWidth="3"/>
          <path d="M35 35 L50 45 L65 35 M50 45 L50 60" 
                stroke="url(#navLogoGradient)" strokeWidth="3" strokeLinecap="round" fill="none"/>
          <circle cx="50" cy="45" r="15" fill="none" stroke="url(#navLogoGradient)" strokeWidth="2"/>
        </svg>
        <span className="nav-brand-text">Sojourn</span>
      </Link>
      <div className="nav-links">
        <Link to="/about">About</Link>
        {token && <Link to="/dashboard">Dashboard</Link>}
        {token && <Link to="/profile">Profile</Link>}
        {!token && <Link to="/login">Login</Link>}
        {!token && <Link to="/signup">Sign up</Link>}
        {token && <button onClick={logout}>Logout</button>}
      </div>
    </nav>
  )
}

export default function App(){
  return (
    <div>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </div>
  )
}
