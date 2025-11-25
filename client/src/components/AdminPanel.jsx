import React, { useState } from 'react'

function AdminPanel() {
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [exportData, setExportData] = useState('')

  const handleClearAll = async () => {
    if (!window.confirm('Are you sure you want to delete ALL data? This action cannot be undone!')) {
      return
    }

    setLoading(true)
    setMessage('')

    try {
      const response = await fetch('/api/admin/clear-all', {
        method: 'DELETE',
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to clear data')
      }

      setMessage('All data cleared successfully!')
    } catch (err) {
      setMessage(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleExport = async () => {
    setLoading(true)
    setMessage('')

    try {
      const response = await fetch('/api/admin/export')
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to export data')
      }

      setExportData(data.csv)
      setMessage('Data exported successfully! Copy the data below or download it.')
    } catch (err) {
      setMessage(err.message)
    } finally {
      setLoading(false)
    }
  }

  const downloadCSV = () => {
    if (!exportData) return

    const blob = new Blob([exportData], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `checkinout-export-${new Date().toISOString().split('T')[0]}.csv`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    window.URL.revokeObjectURL(url)
  }

  return (
    <div>
      <div className="card">
        <h2>Admin Panel</h2>
        
        {message && (
          <div className={`message ${message.includes('successfully') ? 'success' : 'error'}`}>
            {message}
          </div>
        )}

        <div style={{ display: 'grid', gap: '20px', marginTop: '20px' }}>
          <div style={{ 
            padding: '20px', 
            border: '2px solid #2196F3', 
            borderRadius: '8px' 
          }}>
            <h3 style={{ marginBottom: '15px', fontSize: '20px' }}>Export Data</h3>
            <p style={{ marginBottom: '15px', color: '#666' }}>
              Export all check-in/check-out records as CSV for record keeping.
            </p>
            <button
              onClick={handleExport}
              className="secondary-btn"
              disabled={loading}
            >
              {loading ? 'Exporting...' : 'Export Data'}
            </button>
          </div>

          {exportData && (
            <div style={{ 
              padding: '20px', 
              border: '2px solid #4CAF50', 
              borderRadius: '8px',
              background: '#f5f5f5'
            }}>
              <h3 style={{ marginBottom: '15px', fontSize: '20px' }}>Exported Data</h3>
              <textarea
                value={exportData}
                readOnly
                rows="10"
                style={{ 
                  width: '100%', 
                  fontFamily: 'monospace', 
                  fontSize: '14px',
                  marginBottom: '15px'
                }}
              />
              <button
                onClick={downloadCSV}
                className="primary-btn"
              >
                Download CSV File
              </button>
            </div>
          )}

          <div style={{ 
            padding: '20px', 
            border: '2px solid #f44336', 
            borderRadius: '8px',
            background: '#fff3cd'
          }}>
            <h3 style={{ marginBottom: '15px', fontSize: '20px', color: '#856404' }}>
              Clear All Data
            </h3>
            <p style={{ marginBottom: '15px', color: '#856404' }}>
              <strong>Warning:</strong> This will permanently delete all children's data. 
              Only use this at the end of an event. This action cannot be undone!
            </p>
            <button
              onClick={handleClearAll}
              className="danger-btn"
              disabled={loading}
            >
              {loading ? 'Clearing...' : 'Clear All Data'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminPanel

