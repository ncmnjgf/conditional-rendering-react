import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';
import Greeting from './Greeting'; // Make sure Greeting component exists

function App() {
  const [login, setlogin] = useState(false);
  const [light, setlight] = useState(true);

  const togglelogin = () => {
    setlogin(!login);
  };

  const color = () => {
    setlight(!light);
  };

  return (
    <div
      style={{
        backgroundColor: light ? "#ffffff" : "#222222",
        color: light ? "#54b5b5ff" : "#ffffff",
        minHeight: "100vh",
        padding: "20px",
        transition: "all 0.3s ease",
        textAlign: "center",
      }}
    >
      <h1>Learning Condition Rendering</h1>
      <Greeting login={login} />

      <button
        className={login ? "btn logout" : "btn login"}
        onClick={() => {
          togglelogin();
          color();
        }}
      >
        {login ? "Log Out" : "Log In"}
      </button>
    </div>
  );
}

export default App;
