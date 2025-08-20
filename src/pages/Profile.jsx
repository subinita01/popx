import React from 'react';
import styles from '../styles/Profile.module.css';
import profilePic from '../assets/Ellipse 114.png';
import cameraIcon from '../assets/Group 1585.png';

const Profile = () => {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h2>Account Settings</h2>
      </header>
      <div className={styles.profileContainer}>
        <div className={styles.profileHeader}>
          <div className={styles.profileImageContainer}>
            <img src={profilePic} alt="Marry Doe" className={styles.profileImage} />
            <img src={cameraIcon} alt="Edit" className={styles.cameraIcon} />
          </div>
          <div className={styles.profileInfo}>
            <p className={styles.name}>Marry Doe</p>
            <p className={styles.email}>Marry@Gmail.Com</p>
          </div>
        </div>
        <p className={styles.bio}>
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>
      </div>
    </div>
  );
};

export default Profile;