import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home-page">
      <h1>Video Knowledge Platform</h1>
      <p className="tagline">
        Upload videos, get transcripts, and chat with your content.
      </p>
      <div className="home-actions">
        <Link to="/dashboard" className="btn btn-primary">
          Go to Dashboard
        </Link>
        <Link to="/login" className="btn btn-secondary">
          Login
        </Link>
      </div>
    </div>
  );
}

export default Home;
