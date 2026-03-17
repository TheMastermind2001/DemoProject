import { Link } from 'react-router-dom';
import './Login.css';

function Login() {
  return (
    <div className="login-page">
      <div className="login-card">
        <h1>Login</h1>
        <p className="login-subtitle">Sign in to access your video knowledge base</p>
        <div className="login-actions">
          {/* OAuth buttons - backend will provide redirect URLs */}
          <button className="btn btn-google" disabled>
            Sign in with Google (connect backend)
          </button>
          <button className="btn btn-github" disabled>
            Sign in with GitHub (connect backend)
          </button>
        </div>
        <p className="login-note">
          OAuth will be wired when the Spring backend is ready.
        </p>
        <Link to="/dashboard" className="link-dashboard">
          Go to Dashboard →
        </Link>
      </div>
    </div>
  );
}

export default Login;
