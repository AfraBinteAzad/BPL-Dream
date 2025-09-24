import './App.css'
import navimg from "./assets/logo.png"
import dollar from "./assets/dollar.png"
import bgimage from "./assets/bg-shadow.png"
import banner from "./assets/banner-main.png"
import { Suspense, useState } from 'react'
import AvailablePlayers from './Components/AvailablePlayers/AvailablePlayers'
import SelectedPlayers from './Components/SelectedPlayers/SelectedPlayers'

const fetchPlayers = async () => {
  const res = await fetch("./players.json");
  return res.json();
};


function App() {
  const [select,setselect]=useState(0)
  const [toggle,settoggle]=useState(true)
  const [coin,setcoin]=useState(600000000)
  const playerspromise=fetchPlayers()
  const [page,setpage]=useState("Available Players")
  const [playerbuy,setplayerbuy]=useState([])

  const handlebuy=(buy)=>{
    const new_buy=[...playerbuy,buy]
    setplayerbuy(new_buy)
    //console.log(playerbuy)
  }

  const handleDeletePlayer = (indexToRemove) => {
  const updatedPlayers = [...playerbuy];
  updatedPlayers.splice(indexToRemove, 1);   
  setplayerbuy(updatedPlayers);
  const newcount=select-1
  setselect(newcount);
  console.log(select)
};



  const handletoggle=(state)=>{
    if (state){
      settoggle(true)
    }
    else{
      settoggle(false)
    }
  }
  const handlechooseplayer=(playerprice)=>{
      //console.log(playerprice)
      if (coin>=playerprice){
        setcoin(coin-playerprice)
        setselect(select+1)
      }
      else{
        alert("Not Enough Coin!!")
      }
  }
  const handlepage=(state)=>{
    if(state=="True"){
      setpage("Available Players")
    }
    else{
      setpage(`Selected Players (${select})`)
    }
  }
  const handlegoBack = () => {
  setpage("Available Players");
  settoggle(true);
};
  return (
    <>
<div className="navbar max-w-[1200px] mx-auto bg-base-100 shadow-sm">
  <div className="flex-1">
    <a className="text-xl">
      <img className='w-11' src={navimg} alt="" />
    </a>
  </div>
  <div className='flex justify-center gap-5 md:gap-10'>
    <div className='flex gap-3 md:gap-6 justify-center'>
      <p>Home</p>
      <p>Feature</p>
      <p>Teams</p>
      <p>Schedule</p>
    </div>
    <div className="flex gap-1 font-bold">
    <span>{coin}</span>
    <span>Coin</span>
    <img className='w-6.5' src={dollar} alt="" />
  </div>
  </div>
</div>
<div className="navbar flex flex-col justify-center items-center max-w-[1200px] mx-auto shadow-sm rounded-2xl mt-4 bg-black bg-center bg-cover"
style={{ backgroundImage: `url(${bgimage})`}}>
 <img src={banner} alt="" className='w-30 md:w-40 p-3 mt-7'/>
 <p className='font-bold text-white text-center text-2xl md:text-3xl p-3'>Assemble Your Ultimate Dream 11 Cricket Team</p>
 <p className='font-light text-white p-2'>Beyond Boundaries Beyond Limits</p>
<div className='mt-3 mb-7 border-1 border-[#E7FE29] rounded-3xl'>
  <button className="p-2 m-0.5 rounded-[20px] bg-[#E7FE29]  text-black text-[10px] font-semibold hover:scale-105">
  Claim Free Credit
</button>
</div>

</div>
<div className='navbar max-w-[1200px] mx-auto bg-base-100  mt-3.5'>
  <div className='flex justify-between w-full'>
    <p className='font-bold text-[20px] md:text-2xl'>{toggle
    ? "Available Players"
    : `Selected Players (${select})`}</p>
    <div className='flex justify-center gap-1.5 items-center'>
   <button
  onClick={() => {handlepage("True");handletoggle(true);}}
  className={`p-3 font-bold rounded-[10px] hover:scale-105 
    ${page.startsWith("Available")
      ? "bg-[#E7FE29] text-black"
      : " text-gray-500 shadow-sm"}`}
>
  Available
</button>

<button 
  onClick={() =>{handlepage("False");handletoggle(false);}}
  className={`p-3 font-bold rounded-[10px] hover:scale-105 
    ${page.startsWith("Selected")
      ? "bg-[#E7FE29] text-black"
      : " text-gray-500 shadow-sm"}`}
>
  Selected ({select})
</button>

    </div>
  </div>
</div>
{
  toggle===true? <Suspense fallback={
  <span className="loading loading-spinner loading-xl"></span>
}>
<AvailablePlayers playerspromise={playerspromise} handlechooseplayer={handlechooseplayer} handlebuy={handlebuy}></AvailablePlayers>
</Suspense>: 
<Suspense fallback={<span className='className="loading loading-spinner loading-xl'></span>}>
<SelectedPlayers playerbuy={playerbuy} handleDeletePlayer={handleDeletePlayer} handlegoBack={handlegoBack}></SelectedPlayers></Suspense>
}

</>
  )
}

export default App
