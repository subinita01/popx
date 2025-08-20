import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from '../styles/Signup.module.css';

const Signup = () => {
const navigate = useNavigate();
const [agency, setAgency] = useState('Yes');

const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/profile');
};

return (
    <div className={styles.container}>
        <h1 className={styles.title}>Create your PopX account</h1>
        <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.inputGroup}>
                <label htmlFor="fullName">Full Name*</label>
                <input type="text" id="fullName" placeholder="Enter your full name" required />
            </div>
            <div className={styles.inputGroup}>
                <label htmlFor="phone">Phone number*</label>
                <input type="tel" id="phone" placeholder="Enter your phone number" required />
            </div>
            <div className={styles.inputGroup}>
                <label htmlFor="email">Email address*</label>
                <input type="email" id="email" placeholder="Enter your email address" required />
            </div>
            <div className={styles.inputGroup}>
                <label htmlFor="password">Password*</label>
                <input type="password" id="password" placeholder="Enter your password" required />
            </div>
            <div className={styles.inputGroup}>
                <label htmlFor="company">Company name</label>
                <input type="text" id="company" placeholder="Enter your company name" />
            </div>

            <div className={styles.radioContainer}>
                <p>Are you an Agency?*</p>
                <div className={styles.radioOptions}>
                    <div className={styles.radioOption}>
                        <input
                            type="radio"
                            id="yes"
                            name="agency"
                            value="Yes"
                            checked={agency === 'Yes'}
                            onChange={(e) => setAgency(e.target.value)}
                        />
                        <label htmlFor="yes">Yes</label>
                    </div>
                    <div className={styles.radioOption}>
                        <input
                            type="radio"
                            id="no"
                            name="agency"
                            value="No"
                            checked={agency === 'No'}
                            onChange={(e) => setAgency(e.target.value)}
                        />
                        <label htmlFor="no">No</label>
                    </div>
                </div>
            </div>

            <button type="submit" className={styles.submitButton}>
                Create Account
            </button>
        </form>
    </div>
);
};

export default Signup;