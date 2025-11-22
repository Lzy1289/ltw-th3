const { useState, useEffect } = React;

function UserList({ onSelect }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    window
      .fetchModel("user/list")
      .then((data) => {
        if (!cancelled) setUsers(data || []);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || String(err));
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) return React.createElement("div", null, "Loading users...");
  if (error)
    return React.createElement(
      "div",
      { className: "error" },
      "Error: " + error
    );

  return (
    <ul id="user-list">
      {users.map((u) => (
        <li key={u._id} onClick={() => onSelect(u._id)} data-id={u._id}>
          <span>
            {u.first_name} {u.last_name}
          </span>
        </li>
      ))}
    </ul>
  );
}

// Expose component globally so Babel-compiled scripts can access it
window.UserList = UserList;
