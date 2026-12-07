import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { LogIn } from 'lucide-react';
import { useGiveaway } from '../../context/GiveawayContext';

export default function LoginPlaceholder() {
  const { setUser } = useGiveaway();
  const navigate = useNavigate();
  const location = useLocation();
  const returnPath = location.state?.from || '/';

  const handleDemoLogin = () => {
    setUser((prev) => ({ ...prev, isLoggedIn: true }));
    navigate(returnPath);
  };

  return (
    <main className="container py-5">
      <div
        className="mx-auto p-4 rounded-4 text-center"
        style={{
          maxWidth: 420,
          background: 'var(--vl-bg-card)',
          border: '1px solid var(--vl-border-accent)',
        }}
      >
        <h1 className="h4 fw-bold mb-2">Login Required</h1>
        <p className="text-secondary small mb-4">
          Please login to your VELOOP Rewards account before participating in giveaways.
        </p>
        <div className="d-grid gap-2">
          <button
            type="button"
            className="btn btn-primary rounded-pill py-2 fw-bold d-inline-flex align-items-center justify-content-center gap-2"
            onClick={handleDemoLogin}
          >
            <LogIn size={17} />
            Login as Demo User (VE****25)
          </button>
          <button
            type="button"
            className="btn btn-outline-light rounded-pill py-2"
            onClick={() => navigate('/')}
          >
            Back to Giveaway Home
          </button>
        </div>
      </div>
    </main>
  );
}