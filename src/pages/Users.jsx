
import { useEffect, useState } from 'react';

export default function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch('https://dummyjson.com/users')
      .then(r => r.json())
      .then(d => setUsers(d.users));
  }, []);

  return (
    <div className="grid">
      {users.map(u => (
        <div className="card" key={u.id}>
          <h4>{u.firstName} {u.lastName}</h4>
          <p>{u.email}</p>
        </div>
      ))}
    </div>
  );
}
