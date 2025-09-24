import React from 'react'
import del from "../../assets/delete.png"

export default function SelectedPlayers({playerbuy,handleDeletePlayer,handlegoBack}) {
  console.log(playerbuy)
  return (
    <div className='max-w-[1200px] mx-auto bg-base-100 '>
      <div className='flex flex-col gap-5 items-center m-4'>
      {playerbuy.map((player, index) => 
       <div className='flex justify-between w-full items-center shadow-sm p-3 rounded-[10px]'>
       <div className='flex gap-2 justify-center items-center'>
       <img src={player.player_image} alt="" className='w-[35px] h-[35px] rounded-2xl'/>
       <div className='flex flex-col'>
       <p className='font-bold text-[15px]'>{player.player_name}</p>
       <p className='font-bold text-gray-400 text-[10px]'>{player.batting_style}</p>
       </div>
       </div>
       <div>
        <img onClick={()=>handleDeletePlayer(index)} src={del} alt="" className='w-[20px] h-[20px]'/>
       </div>
       </div>
      )}

      </div>
      <div className=''>
      <button onClick={handlegoBack} className="p-2 border-2 rounded-[20px] bg-[#E7FE29]  m-3 text-black text-[10px] font-semibold hover:scale-105">
  Add More Player
</button></div>
    </div>
    
  )
}
