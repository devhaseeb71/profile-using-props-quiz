import React from 'react';
import ProfileContainer from './components/ProfileContainer';
import './App.css';

function App() {
  const user = {
    image: './haseeb.jpg',
    name: '🍁🌹Sardar Haseeb🌹🍁',
    followers: '3M',
    posts: 103,
    likes: '1M',
  };

  return (
    <div className="App">
      <ProfileContainer user={user} className="custom-profile" />
    </div>
  );
}

export default App;
