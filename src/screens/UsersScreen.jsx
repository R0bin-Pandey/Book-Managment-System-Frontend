import React, { useEffect, useState } from 'react';
import API from '../api';
import UserCard from '../components/UserCard';

export default function UsersScreen() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    API.get('/auth') // `/auth` route returns all users
      .then(res => setUsers(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ padding: '1rem', display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
      {users.map(user => <UserCard key={user.id} user={user} />)}
    </div>
  );
}
