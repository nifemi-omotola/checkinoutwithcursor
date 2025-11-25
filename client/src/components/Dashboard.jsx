import React, { useState, useEffect } from 'react'

function Dashboard() {
  const [children, setChildren] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [stats, setStats] = useState({ total: 0, checked_in: 0, checked_out: 0 })

  useEffect(() => {
    loadChildren()
    loadStats()
    const interval = setInterval(() => {
      loadChildren()
      loadStats()
    }, 5000) // Refresh every 5 seconds

    return () => clearInterval(interval)
  }, [])

  const loadChildren = async () => {
    try {
      const response = await fetch('/api/children')
      const data = await response.json()
      setChildren(data)
    } catch (err) {
      console.error('Error loading children:', err)
    } finally {
      setLoading(false)
    }
  }

  const loadStats = async () => {
    try {
      const response = await fetch('/api/admin/stats')
      const data = await response.json()
      setStats(data)
    } catch (err) {
      console.error('Error loading stats:', err)
    }
  }

  const filteredChildren = children.filter(child => {
    if (!searchQuery) return true
    const query = searchQuery.toLowerCase()
    return (
      child.name.toLowerCase().includes(query) ||
      child.guardian_name.toLowerCase().includes(query)
    )
  })

  const formatTime = (timeString) => {
    if (!timeString) return 'N/A'
    const date = new Date(timeString)
    return date.toLocaleString()
  }

  return (
    <div>
      <div className="card">
        <h2>Dashboard - Real-Time Status</h2>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '20px',
          marginBottom: '30px'
        }}>
          <div style={{ 
            padding: '20px', 
            background: '#2196F3', 
            color: 'white', 
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '36px', fontWeight: '700' }}>{stats.total}</div>
            <div style={{ fontSize: '18px' }}>Total Children</div>
          </div>
          <div style={{ 
            padding: '20px', 
            background: '#4CAF50', 
            color: 'white', 
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '36px', fontWeight: '700' }}>{stats.checked_in}</div>
            <div style={{ fontSize: '18px' }}>Checked In</div>
          </div>
          <div style={{ 
            padding: '20px', 
            background: '#757575', 
            color: 'white', 
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '36px', fontWeight: '700' }}>{stats.checked_out}</div>
            <div style={{ fontSize: '18px' }}>Checked Out</div>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="search">Search Children</label>
          <input
            id="search"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by child's name or guardian's name"
          />
        </div>
      </div>

      <div className="card">
        <h2>All Children ({filteredChildren.length})</h2>
        
        {loading ? (
          <div style={{ textAlign: 'center', padding: '40px', fontSize: '18px' }}>
            Loading...
          </div>
        ) : filteredChildren.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', fontSize: '18px', color: '#666' }}>
            No children found
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#f5f5f5' }}>
                  <th style={{ padding: '15px', textAlign: 'left', borderBottom: '2px solid #ddd' }}>Name</th>
                  <th style={{ padding: '15px', textAlign: 'left', borderBottom: '2px solid #ddd' }}>Age</th>
                  <th style={{ padding: '15px', textAlign: 'left', borderBottom: '2px solid #ddd' }}>Guardian</th>
                  <th style={{ padding: '15px', textAlign: 'left', borderBottom: '2px solid #ddd' }}>Contact</th>
                  <th style={{ padding: '15px', textAlign: 'left', borderBottom: '2px solid #ddd' }}>Check-In Time</th>
                  <th style={{ padding: '15px', textAlign: 'left', borderBottom: '2px solid #ddd' }}>Check-Out Time</th>
                  <th style={{ padding: '15px', textAlign: 'left', borderBottom: '2px solid #ddd' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredChildren.map(child => (
                  <tr key={child.id} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ padding: '15px', fontSize: '16px' }}>{child.name}</td>
                    <td style={{ padding: '15px', fontSize: '16px' }}>{child.age || 'N/A'}</td>
                    <td style={{ padding: '15px', fontSize: '16px' }}>{child.guardian_name}</td>
                    <td style={{ padding: '15px', fontSize: '16px' }}>{child.guardian_contact}</td>
                    <td style={{ padding: '15px', fontSize: '16px' }}>{formatTime(child.check_in_time)}</td>
                    <td style={{ padding: '15px', fontSize: '16px' }}>{formatTime(child.check_out_time)}</td>
                    <td style={{ padding: '15px' }}>
                      {child.status === 'checked_in' ? (
                        <span className="success-badge">Checked In</span>
                      ) : (
                        <span className="out-badge">Checked Out</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard

