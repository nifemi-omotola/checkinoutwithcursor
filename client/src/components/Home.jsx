import React from 'react'

function Home() {
  return (
    <div className="card">
      <h2>Welcome to the Child Check-In/Out System</h2>
      <div style={{ fontSize: '20px', lineHeight: '1.8', marginTop: '20px' }}>
        <p style={{ marginBottom: '20px' }}>
          This system helps you manage child check-ins and check-outs for events safely and efficiently.
        </p>
        
        <div style={{ marginTop: '30px' }}>
          <h3 style={{ fontSize: '22px', marginBottom: '15px' }}>Quick Actions:</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li style={{ marginBottom: '15px', padding: '15px', background: '#f5f5f5', borderRadius: '8px' }}>
              <strong>Check In Child:</strong> Register a child when they arrive at the event
            </li>
            <li style={{ marginBottom: '15px', padding: '15px', background: '#f5f5f5', borderRadius: '8px' }}>
              <strong>Check Out Child:</strong> Securely verify and check out a child when they leave
            </li>
            <li style={{ marginBottom: '15px', padding: '15px', background: '#f5f5f5', borderRadius: '8px' }}>
              <strong>Dashboard:</strong> View all children and their current status in real-time
            </li>
          </ul>
        </div>

        <div style={{ marginTop: '30px', padding: '20px', background: '#e3f2fd', borderRadius: '8px' }}>
          <h3 style={{ fontSize: '22px', marginBottom: '15px' }}>Instructions:</h3>
          <ol style={{ paddingLeft: '20px', lineHeight: '1.8' }}>
            <li>Click "Check In Child" to register a child when they arrive</li>
            <li>Fill in the child's information and guardian details</li>
            <li>Use "Dashboard" to see all checked-in children</li>
            <li>When a child leaves, use "Check Out Child" to verify and complete the process</li>
          </ol>
        </div>
      </div>
    </div>
  )
}

export default Home

