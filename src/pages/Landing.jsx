import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from '../styles/Landing.module.css';

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Welcome to PopX</h1>
        <p className={styles.subtitle}>Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>
      </div>
      <div className={styles.buttonContainer}>
        <button onClick={() => navigate('/signup')} className={styles.createAccountButton}>
          Create Account
        </button>
        <button onClick={() => navigate('/login')} className={styles.loginButton}>
          Already Registered? Login
        </button>
      </div>
    </div>
  );
};

export default Landing;