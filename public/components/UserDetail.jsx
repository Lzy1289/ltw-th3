const { useState, useEffect } = React;

function UserDetail({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!userId) return;
    let cancelled = false;
    setLoading(true);
    window
      .fetchModel(`user/${userId}`)
      .then((data) => {
        if (!cancelled) setUser(data);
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
  }, [userId]);

  if (!userId)
    return React.createElement("div", null, "Select a user to view details.");
  if (loading) return React.createElement("div", null, "Loading user...");
  if (error)
    return React.createElement(
      "div",
      { className: "error" },
      "Error: " + error
    );
  if (!user) return null;

  return (
    <div id="user-detail">
      <h2>
        {user.first_name} {user.last_name}
      </h2>
      <div>
        <strong>Location:</strong> {user.location || ""}
      </div>
      <div>
        <strong>Occupation:</strong> {user.occupation || ""}
      </div>
      <div
        style={{ marginTop: 8 }}
        dangerouslySetInnerHTML={{ __html: user.description || "" }}
      />
    </div>
  );
}

window.UserDetail = UserDetail;
