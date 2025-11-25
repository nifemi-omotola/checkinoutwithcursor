import React, { useState, useEffect } from 'react'
import Login from './components/Login'
import Home from './components/Home'
import CheckIn from './components/CheckIn'
import CheckOut from './components/CheckOut'
import Dashboard from './components/Dashboard'
import AdminPanel from './components/AdminPanel'
import './App.css'

function App() {
  const [user, setUser] = useState(null)
  const [currentView, setCurrentView] = useState('home')

  useEffect(() => {
    // Check if user is logged in (simple check)
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
  }, [])

  const handleLogin = (userData) => {
    setUser(userData)
    localStorage.setItem('user', JSON.stringify(userData))
    setCurrentView('home')
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem('user')
    setCurrentView('home')
  }

  if (!user) {
    return <Login onLogin={handleLogin} />
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Child Check-In/Out System</h1>
        <div className="header-actions">
          <span className="user-info">Welcome, {user.username} ({user.role})</span>
          <button onClick={handleLogout} className="secondary-btn">Logout</button>
        </div>
      </header>

      <nav className="main-nav">
        <button 
          onClick={() => setCurrentView('home')} 
          className={currentView === 'home' ? 'active' : ''}
        >
          Home
        </button>
        <button 
          onClick={() => setCurrentView('checkin')} 
          className={currentView === 'checkin' ? 'active' : ''}
        >
          Check In Child
        </button>
        <button 
          onClick={() => setCurrentView('checkout')} 
          className={currentView === 'checkout' ? 'active' : ''}
        >
          Check Out Child
        </button>
        <button 
          onClick={() => setCurrentView('dashboard')} 
          className={currentView === 'dashboard' ? 'active' : ''}
        >
          Dashboard
        </button>
        {user.role === 'admin' && (
          <button 
            onClick={() => setCurrentView('admin')} 
            className={currentView === 'admin' ? 'active' : ''}
          >
            Admin Panel
          </button>
        )}
      </nav>

      <main className="main-content">
        {currentView === 'home' && <Home />}
        {currentView === 'checkin' && <CheckIn onSuccess={() => setCurrentView('dashboard')} />}
        {currentView === 'checkout' && <CheckOut onSuccess={() => setCurrentView('dashboard')} />}
        {currentView === 'dashboard' && <Dashboard />}
        {currentView === 'admin' && <AdminPanel />}
      </main>
    </div>
  )
}

export default App

