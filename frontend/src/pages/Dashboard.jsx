import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { listVideos } from '../api/client';
import './Dashboard.css';

function Dashboard() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    listVideos()
      .then((data) => setVideos(data))
      .catch((err) => setError(err.message || 'Failed to load videos'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="dashboard">
        <h1>My Videos</h1>
        <p className="loading">Loading videos...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard">
        <h1>My Videos</h1>
        <p className="error">{error}</p>
        <p className="hint">Start the Spring backend to see your videos.</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <h1>My Videos</h1>
      <Link to="/upload" className="btn-upload">
        + Upload Video
      </Link>
      {videos.length === 0 ? (
        <p className="empty">No videos yet. Upload your first video to get started.</p>
      ) : (
        <ul className="video-list">
          {videos.map((video) => (
            <li key={video.id}>
              <Link to={`/videos/${video.id}`}>
                <span className="video-title">{video.title || video.filename || 'Untitled'}</span>
                <span className="video-meta">{video.status || 'pending'}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Dashboard;
