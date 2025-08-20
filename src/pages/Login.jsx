import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from '../styles/Login.module.css';

const Login = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        // Simple validation to enable button
        if (email && password) {
            navigate('/profile');
        }
    };

    const isFormFilled = email && password;

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Signin to your PopX account</h1>
            <p className={styles.subtitle}>Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>

            <form className={styles.form} onSubmit={handleLogin}>
                <div className={styles.inputGroup}>
                    <label htmlFor="email">Email Address</label>
                    <input 
                        type="email" 
                        id="email" 
                        placeholder="Enter email address" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
                <div className={styles.inputGroup}>
                    <label htmlFor="password">Password</label>
                    <input 
                        type="password" 
                        id="password" 
                        placeholder="Enter password" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>
                <button 
                    type="submit" 
                    className={`${styles.loginButton} ${isFormFilled ? styles.active : ''}`}
                    disabled={!isFormFilled}
                >
                    Login
                </button>
            </form>
        </div>
    );
};

export default Login;