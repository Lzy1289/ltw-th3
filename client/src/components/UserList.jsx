import React, { useEffect, useState } from "react";
import { fetchModel } from "../lib/api";

export default function UserList({ onSelect }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    fetchModel("user/list")
      .then((data) => mounted && setUsers(data || []))
      .catch((err) => mounted && setError(err.message))
      .finally(() => mounted && setLoading(false));
    return () => {
      mounted = false;
    };
  }, []);

  if (loading) return <div>Loading users...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <ul className="user-list">
      {users.map((u) => (
        <li key={u._id} onClick={() => onSelect(u._id)}>
          {u.first_name} {u.last_name}
        </li>
      ))}
    </ul>
  );
}
