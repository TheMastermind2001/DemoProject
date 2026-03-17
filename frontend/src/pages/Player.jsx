import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getVideo } from '../api/client';
import './Player.css';

function Player() {
  const { id } = useParams();
  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getVideo(id)
      .then(setVideo)
      .catch((err) => setError(err.message || 'Failed to load video'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="player-page">
        <p className="loading">Loading video...</p>
      </div>
    );
  }

  if (error || !video) {
    return (
      <div className="player-page">
        <p className="error">{error || 'Video not found'}</p>
        <Link to="/dashboard">Back to Dashboard</Link>
      </div>
    );
  }

  const videoUrl = video.url || video.streamUrl || '';

  return (
    <div className="player-page">
      <div className="player-header">
        <Link to="/dashboard" className="back-link">← Dashboard</Link>
        <h1>{video.title || video.filename || 'Video'}</h1>
      </div>
      <div className="player-container">
        <div className="video-wrapper">
          {videoUrl ? (
            <video
              src={videoUrl}
              controls
              className="video-element"
            >
              Your browser does not support the video tag.
            </video>
          ) : (
            <div className="video-placeholder">
              <p>No video URL yet.</p>
              <p className="hint">Backend will provide signed URL or stream path.</p>
            </div>
          )}
        </div>
        <aside className="sidebar">
          <h3>Transcript</h3>
          <p className="sidebar-placeholder">
            Transcript will appear here after processing.
          </p>
        </aside>
      </div>
    </div>
  );
}

export default Player;
