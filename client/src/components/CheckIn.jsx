import React, { useState } from 'react'

function CheckIn({ onSuccess }) {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    guardianName: '',
    guardianContact: '',
    authorizedPickup: '',
    eventCode: ''
  })
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')
    setLoading(true)

    try {
      const response = await fetch('/api/children/checkin', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          age: formData.age ? parseInt(formData.age) : null,
          guardianName: formData.guardianName,
          guardianContact: formData.guardianContact,
          authorizedPickup: formData.authorizedPickup || null,
          eventCode: formData.eventCode || null
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Check-in failed')
      }

      setMessage('Child checked in successfully!')
      setFormData({
        name: '',
        age: '',
        guardianName: '',
        guardianContact: '',
        authorizedPickup: '',
        eventCode: ''
      })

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
      <h2>Check In Child</h2>
      
      {message && (
        <div className={`message ${message.includes('successfully') ? 'success' : 'error'}`}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Child's Name *</label>
          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Enter child's full name"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="age">Age</label>
            <input
              id="age"
              name="age"
              type="number"
              min="0"
              max="18"
              value={formData.age}
              onChange={handleChange}
              placeholder="Enter age"
            />
          </div>

          <div className="form-group">
            <label htmlFor="eventCode">Event Code (Optional)</label>
            <input
              id="eventCode"
              name="eventCode"
              type="text"
              value={formData.eventCode}
              onChange={handleChange}
              placeholder="Event code if applicable"
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="guardianName">Guardian's Name *</label>
          <input
            id="guardianName"
            name="guardianName"
            type="text"
            value={formData.guardianName}
            onChange={handleChange}
            required
            placeholder="Enter guardian's full name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="guardianContact">Guardian's Contact *</label>
          <input
            id="guardianContact"
            name="guardianContact"
            type="tel"
            value={formData.guardianContact}
            onChange={handleChange}
            required
            placeholder="Phone number or email"
          />
        </div>

        <div className="form-group">
          <label htmlFor="authorizedPickup">Authorized Pick-Up Persons (Optional)</label>
          <textarea
            id="authorizedPickup"
            name="authorizedPickup"
            value={formData.authorizedPickup}
            onChange={handleChange}
            placeholder="Enter names separated by commas (e.g., John Doe, Jane Smith)"
            rows="3"
          />
          <small style={{ color: '#666', fontSize: '14px', marginTop: '5px', display: 'block' }}>
            List additional people authorized to pick up this child
          </small>
        </div>

        <button
          type="submit"
          className="primary-btn"
          disabled={loading}
          style={{ width: '100%', marginTop: '10px' }}
        >
          {loading ? 'Checking In...' : 'Check In Child'}
        </button>
      </form>
    </div>
  )
}

export default CheckIn

