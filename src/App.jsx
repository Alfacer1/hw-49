import React from 'react';
import UserProfile from './components/UserProfile'; 
import './App.css'; 

function App() {
  return (
    <div className="App">
      <h1>Асинхронне завантаження профілю</h1>
      <UserProfile /> 
    </div>
  );
}

export default App;