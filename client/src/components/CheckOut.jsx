import React, { useState, useEffect } from 'react'

function CheckOut({ onSuccess }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [children, setChildren] = useState([])
  const [selectedChild, setSelectedChild] = useState(null)
  const [guardianName, setGuardianName] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (searchQuery.length > 0) {
      searchChildren()
    } else {
      setChildren([])
    }
  }, [searchQuery])

  const searchChildren = async () => {
    try {
      const response = await fetch(`/api/children/search?query=${encodeURIComponent(searchQuery)}`)
      const data = await response.json()
      setChildren(data)
    } catch (err) {
      console.error('Search error:', err)
    }
  }

  const handleSelectChild = (child) => {
    setSelectedChild(child)
    setGuardianName('')
    setMessage('')
  }

  const handleCheckOut = async (e) => {
    e.preventDefault()
    if (!selectedChild) return

    setMessage('')
    setLoading(true)

    try {
      const response = await fetch('/api/children/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          childId: selectedChild.id,
          guardianName: guardianName || null
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Check-out failed')
      }

      setMessage('Child checked out successfully!')
      setSelectedChild(null)
      setSearchQuery('')
      setGuardianName('')
      setChildren([])

      setTimeout(() => {
        if (onSuccess) onSuccess()
      }, 1500)
    } catch (err) {
      setMessage(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="card">
      <h2>Check Out Child</h2>
      
      {message && (
        <div className={`message ${message.includes('successfully') ? 'success' : 'error'}`}>
          {message}
        </div>
      )}

      {!selectedChild ? (
        <div>
          <div className="form-group">
            <label htmlFor="search">Search for Child</label>
            <input
              id="search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Enter child's name or guardian's name"
              autoFocus
            />
          </div>

          {children.length > 0 && (
            <div style={{ marginTop: '20px' }}>
              <h3 style={{ marginBottom: '15px', fontSize: '20px' }}>Select Child:</h3>
              <div style={{ display: 'grid', gap: '10px' }}>
                {children
                  .filter(child => child.status === 'checked_in')
                  .map(child => (
                    <div
                      key={child.id}
                      onClick={() => handleSelectChild(child)}
                      style={{
                        padding: '20px',
                        border: '2px solid #2196F3',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        background: '#f5f5f5',
                        transition: 'all 0.2s'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.background = '#e3f2fd'}
                      onMouseLeave={(e) => e.currentTarget.style.background = '#f5f5f5'}
                    >
                      <div style={{ fontSize: '20px', fontWeight: '600', marginBottom: '8px' }}>
                        {child.name} {child.age && `(Age: ${child.age})`}
                      </div>
                      <div style={{ fontSize: '16px', color: '#666' }}>
                        Guardian: {child.guardian_name}
                      </div>
                      {child.authorized_pickup && (
                        <div style={{ fontSize: '14px', color: '#666', marginTop: '5px' }}>
                          Authorized: {child.authorized_pickup}
                        </div>
                      )}
                      <div className="success-badge" style={{ marginTop: '10px' }}>
                        Checked In
                      </div>
                    </div>
                  ))}
              </div>
              {children.filter(child => child.status === 'checked_in').length === 0 && (
                <div className="message" style={{ background: '#fff3cd', color: '#856404' }}>
                  No checked-in children found matching your search.
                </div>
              )}
            </div>
          )}
        </div>
      ) : (
        <div>
          <div style={{ 
            padding: '20px', 
            background: '#e3f2fd', 
            borderRadius: '8px', 
            marginBottom: '20px' 
          }}>
            <h3 style={{ marginBottom: '15px', fontSize: '20px' }}>Child Information:</h3>
            <div style={{ fontSize: '18px', lineHeight: '1.8' }}>
              <div><strong>Name:</strong> {selectedChild.name}</div>
              {selectedChild.age && <div><strong>Age:</strong> {selectedChild.age}</div>}
              <div><strong>Guardian:</strong> {selectedChild.guardian_name}</div>
              <div><strong>Contact:</strong> {selectedChild.guardian_contact}</div>
              {selectedChild.authorized_pickup && (
                <div><strong>Authorized Pick-Up:</strong> {selectedChild.authorized_pickup}</div>
              )}
            </div>
          </div>

          <form onSubmit={handleCheckOut}>
            <div className="form-group">
              <label htmlFor="guardianName">Guardian's Name (for verification)</label>
              <input
                id="guardianName"
                type="text"
                value={guardianName}
                onChange={(e) => setGuardianName(e.target.value)}
                placeholder="Enter guardian's name to verify"
                autoFocus
              />
              <small style={{ color: '#666', fontSize: '14px', marginTop: '5px', display: 'block' }}>
                Verify the pick-up person's name matches the guardian or authorized list
              </small>
            </div>

            <div style={{ display: 'flex', gap: '15px', marginTop: '20px' }}>
              <button
                type="button"
                className="secondary-btn"
                onClick={() => {
                  setSelectedChild(null)
                  setGuardianName('')
                  setMessage('')
                }}
                style={{ flex: 1 }}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="primary-btn"
                disabled={loading}
                style={{ flex: 1 }}
              >
                {loading ? 'Checking Out...' : 'Check Out Child'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}

export default CheckOut

