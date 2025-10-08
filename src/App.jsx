import React,{useState} from 'react'
import StartScreen from "./components/StartScreen/StartScreen";
import GameScreen from './components/GameScreen/GameScreen';

function App() {
  const [start,setStart] = useState(false)
  return (
    <>
      {!start && <StartScreen setStart={setStart}/>}
      {start && <GameScreen setStart={setStart}/>}
    </>
  );
}

export default App;
