import React from 'react';
import { useAuth } from '../context/AuthContext';

const Navbar = ({ onShowLogin, onShowRegister }) => {
  const { user, logout, isAuthenticated } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <h1>Trello Clone</h1>
        <div className="navbar-nav">
          {isAuthenticated ? (
            <>
              <span>Welcome, {user?.firstName}!</span>
              <button onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <button onClick={onShowLogin}>Login</button>
              <button onClick={onShowRegister}>Register</button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;