import { Suspense, useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';

import AvailablePlayers from "./components/AvailablePlayer/AvailablePlayers";
import SelectedPlayerss from "./components/SelectedPlayers/SelectedPlayers";
import Navbar from './components/Navbar/Navbar';
import SelectedPlayers from './components/SelectedPlayers/SelectedPlayers';
const playersPromise = fetch('players.json').then(res => res.json());
function App() {
  const [availableBalance,setAvailableBalance] = useState(6000000000)
  const [count, setCount] = useState(0);
  const [toggle,setToggle] = useState(true)
  const [purchasedPlayers,setPurchasedPlayers] = useState([])
  console.log(purchasedPlayers)

  return (
    <>
    <div className="max-w-[1200px] mx-auto">
   <Navbar availableBalance={availableBalance}></Navbar>
   <div className='flex justify-between '>
<h1 className='font-bold'>{
   toggle===true? "Available Players":"Selected Player (4/6)"
  }
 
</h1>
  <div>
    <button
  onClick={() => setToggle(true)}
  className={`p-3 border border-gray-400 rounded-l-2xl border-r-0 ${
    toggle === true ? "bg-[#E7FE29]" : ""
  }`}
>
  Available
</button>
  <button
  onClick={() => setToggle(false)}
  className={`p-3 border border-gray-400 rounded-r-2xl border-l-0 ${
    toggle === false ? "bg-[#E7FE29]" : ""
  }`}
>
  Selected <span>({purchasedPlayers.length})</span>
</button>
  </div>
   </div>
   
    </div>
    {
      toggle === true?<Suspense fallback={<div>Loading players...</div>}>
        <AvailablePlayers purchasedPlayers={purchasedPlayers} setPurchasedPlayers={setPurchasedPlayers} availableBalance={availableBalance} setAvailableBalance={setAvailableBalance} playersPromise={playersPromise} />
      </Suspense>: <SelectedPlayers purchasedPlayers={purchasedPlayers}></SelectedPlayers>
    }
  
    </>
  );
}

export default App;