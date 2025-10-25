import React from 'react';
import ProfileHeader from './ProfileHeader';
import ProfileStats from './ProfileStats';
import './ProfileContainer.css';

const ProfileContainer = ({ user, className = '' }) => {
  const { image, name, followers, posts, likes } = user;
  const stats = [
    { label: 'Followers', value: followers },
    { label: 'Posts', value: posts },
    { label: 'Likes', value: likes }
  ];

  return (
    <div className={`profile-container ${className}`}>
      <ProfileHeader image={image} name={name} />
      <ProfileStats stats={stats} />
    </div>
  );
};

export default ProfileContainer;
