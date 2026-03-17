import { Link, Outlet } from 'react-router-dom';
import './Layout.css';

function Layout() {
  // Placeholder - will be replaced when auth is wired
  const isLoggedIn = false;

  return (
    <div className="layout">
      <header className="header">
        <Link to="/" className="logo">
          VideoKnowledge
        </Link>
        <nav className="nav">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/upload">Upload</Link>
          {isLoggedIn ? (
            <button onClick={() => {}}>Logout</button>
          ) : (
            <Link to="/login">Login</Link>
          )}
        </nav>
      </header>
      <main className="main">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
