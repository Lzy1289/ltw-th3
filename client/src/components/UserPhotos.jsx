import React, { useEffect, useState } from "react";
import { fetchModel } from "../lib/api";

export default function UserPhotos({ userId }) {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!userId) return;
    let mounted = true;
    setLoading(true);
    fetchModel(`photo/photosOfUser/${userId}`)
      .then((data) => mounted && setPhotos(data || []))
      .catch((err) => mounted && setError(err.message))
      .finally(() => mounted && setLoading(false));
    return () => (mounted = false);
  }, [userId]);

  if (!userId) return <div>Select a user to view photos.</div>;
  if (loading) return <div>Loading photos...</div>;
  if (error) return <div className="error">Error: {error}</div>;
  if (!photos || photos.length === 0) return <div>No photos.</div>;

  return (
    <div className="photos">
      <h3>Photos</h3>
      <div className="photo-grid">
        {photos.map((p) => (
          <div className="photo" key={p._id}>
            <img
              src={`/images/${p.file_name}`}
              alt={p.file_name}
              onError={(e) =>
                (e.currentTarget.src =
                  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="100%" height="100%" fill="#ddd"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#666">No image</text></svg>')
              }
            />
            <div className="meta">{new Date(p.date_time).toLocaleString()}</div>
            {p.comments && p.comments.length > 0 && (
              <div className="comments">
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
