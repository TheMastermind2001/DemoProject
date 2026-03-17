import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { uploadVideo } from '../api/client';
import './Upload.css';

function Upload() {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return;
    setUploading(true);
    setError(null);
    try {
      const result = await uploadVideo(file);
      navigate(`/videos/${result.id}`);
    } catch (err) {
      setError(err.message || 'Upload failed. Is the backend running?');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="upload-page">
      <h1>Upload Video</h1>
      <p className="upload-note">Max 10 minutes. Supported: MP4, WebM, MOV.</p>
      <form onSubmit={handleSubmit} className="upload-form">
        <label className="upload-label">
          <span>Choose a video file</span>
          <input
            type="file"
            accept="video/mp4,video/webm,video/quicktime"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            disabled={uploading}
          />
        </label>
        {file && <p className="file-name">{file.name}</p>}
        {error && <p className="error">{error}</p>}
        <button type="submit" disabled={!file || uploading} className="btn-submit">
          {uploading ? 'Uploading...' : 'Upload'}
        </button>
      </form>
    </div>
  );
}

export default Upload;
