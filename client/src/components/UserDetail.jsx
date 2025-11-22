import React, { useEffect, useState } from "react";
import { fetchModel } from "../lib/api";

export default function UserDetail({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!userId) return;
    let mounted = true;
    setLoading(true);
    fetchModel(`user/${userId}`)
      .then((data) => mounted && setUser(data))
      .catch((err) => mounted && setError(err.message))
      .finally(() => mounted && setLoading(false));
    return () => (mounted = false);
  }, [userId]);

  if (!userId) return <div>Select a user to view details.</div>;
  if (loading) return <div>Loading user...</div>;
  if (error) return <div className="error">Error: {error}</div>;
  if (!user) return null;

  return (
    <div className="user-detail">
      <h2>
        {user.first_name} {user.last_name}
      </h2>
      <div>
        <strong>Location:</strong> {user.location}
      </div>
      <div>
        <strong>Occupation:</strong> {user.occupation}
      </div>
      <div dangerouslySetInnerHTML={{ __html: user.description || "" }} />
    </div>
  );
}
