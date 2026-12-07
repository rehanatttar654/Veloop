import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, LogIn, LogOut, UserCheck } from 'lucide-react';
import { useGiveaway } from '../../context/GiveawayContext';
import styles from './Navbar.module.css';

const Navbar = () => {
  const { user, toggleLogin } = useGiveaway();
  const location = useLocation();
  const isDetailPage = location.pathname.startsWith('/giveaway/');

  return (
    <header className={styles.navbar}>
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.leftGroup}>
            {isDetailPage ? (
              <Link to="/" className={styles.backLink} aria-label="Return to Giveaway Home">
                <ArrowLeft size={16} />
                <span className="d-none d-sm-inline">Giveaway Home</span>
                <span className="d-inline d-sm-none">Giveaway</span>
              </Link>
            ) : null}

            <Link to="/" className={styles.brand}>
              <span className={styles.logoMark} aria-hidden="true">VR</span>
              <span className={styles.brandText}>
                <span className={styles.brandName}>VELOOP</span>
                <span className={styles.brandSub}>REWARDS</span>
              </span>
            </Link>
          </div>

          <div className={styles.rightGroup}>
            {user.isLoggedIn && (
              <>
                <div className={styles.walletGroup} aria-label="Available virtual currency balances">
                  <span className={styles.balancePill} title="VELOOP Energy">
                    <span className={styles.veDot} />
                    {user.balances.VEs.toLocaleString()} VEs
                  </span>
                  <span className={styles.balancePill} title="Super VELOOP Energy">
                    <span className={styles.sveDot} />
                    {user.balances.SVEs.toLocaleString()} SVEs
                  </span>
                  <span className={styles.balancePill} title="Reward Tokens">
                    <span className={styles.tokenDot} />
                    {user.balances.Tokens.toLocaleString()} Tokens
                  </span>
                </div>

                <span className={styles.userChip}>
                  <UserCheck size={14} />
                  {user.maskedId}
                </span>
              </>
            )}

            <button
              type="button"
              onClick={toggleLogin}
              className={`${styles.authBtn} ${user.isLoggedIn ? styles.logoutBtn : ''}`}
            >
              {user.isLoggedIn ? (
                <>
                  <LogOut size={15} />
                  <span>Logout</span>
                </>
              ) : (
                <>
                  <LogIn size={15} />
                  <span>Login</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;