import React from 'react';

const ProfileStats = ({ stats, className = '' }) => {
  return (
    <div className={`profile-stats ${className}`}>
      {stats.map((stat, index) => (
        <div key={index} className="stat">
          <span className="stat-label">{stat.label}:</span>
          <span className="stat-value">{stat.value}</span>
        </div>
      ))}
    </div>
  );
};

export default ProfileStats;
