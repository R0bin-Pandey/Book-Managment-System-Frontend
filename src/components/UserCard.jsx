import React from 'react';

export default function UserCard({ user }) {
  return (
    <div style={{
      border: '1px solid #ccc',
      borderRadius: '12px',
      padding: '1rem',
      textAlign: 'center',
      marginBottom: '1rem',
      boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
      maxWidth: '250px'
    }}>
      <h3>{user.name}</h3>
      {user.email && <p>Email: {user.email}</p>}
      <p>Role: {user.role}</p>
    </div>
  );
}
