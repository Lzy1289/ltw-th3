const { useState, useEffect } = React;

function UserPhotos({ userId }) {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!userId) return;
    let cancelled = false;
    setLoading(true);
    window
      .fetchModel(`photo/photosOfUser/${userId}`)
      .then((data) => {
        if (!cancelled) setPhotos(data || []);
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
    return React.createElement("div", null, "Select a user to view photos.");
  if (loading) return React.createElement("div", null, "Loading photos...");
  if (error)
    return React.createElement(
      "div",
      { className: "error" },
      "Error: " + error
    );
  if (!photos || photos.length === 0)
    return React.createElement("div", null, "No photos.");

  return (
    <div id="user-photos">
      <h3>Photos</h3>
      <div className="photo-grid">
        {photos.map((p) => (
          <div className="photo" key={p._id}>
            <img
              src={`/images/${p.file_name}`}
              alt={p.file_name}
              onError={(e) => {
                e.target.src =
                  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="100%" height="100%" fill="#ddd"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#666">No image</text></svg>';
              }}
            />
            <div style={{ fontSize: "13px", marginTop: 6 }}>
              {new Date(p.date_time).toLocaleString()}
            </div>
            {p.comments && p.comments.length > 0 && (
              <div>
                {p.comments.map((c) => (
                  <div className="comment" key={c._id}>
                    <strong>
                      {c.user
                        ? `${c.user.first_name} ${c.user.last_name}`
                        : "Unknown"}
                    </strong>
                    : {c.comment}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

window.UserPhotos = UserPhotos;
