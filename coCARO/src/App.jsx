import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';
import Game from './Game.jsx';
import Bang from './Bang.jsx';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      
        <Game></Game>
      
    </>
  )
}

export default App;
