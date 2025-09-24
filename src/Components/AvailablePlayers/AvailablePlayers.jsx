import React, { use } from 'react'
import profile from "../../assets/profile.png"
import flag from "../../assets/flag.png"
export default function AvailablePlayers({playerspromise,handlechooseplayer,handlebuy}) {
  const players=use(playerspromise)
  //console.log(players)
  return (
    
    <div className='max-w-[1200px] mx-auto bg-base-100 '>
    <div className='grid grid-cols-1 md:grid-cols-3 gap-8 items-center justify-center p-5'>
       {
      players.map(player=>
       
    <div key={player.id} className="card bg-base-100 w-96 shadow-sm p-3">
    <figure>
    <img
      src={player["player_image"]}
      alt="Shoes" className='rounded-2xl w-[200px] h-[200px] md:w-[300px] md:h-[300px] object-cover'/>
  </figure>
  <div className="card-body">
    <div className='flex gap-2 m-2'>
    <img src={profile} alt="" />
    <h2 className="card-title">{player.player_name}</h2>
    </div>
    <div className='flex justify-between w-full m-2 pb-3 border-b-1 border-gray-200'>
    <div className='flex gap-3 justify-center items-center'>
    <img src={flag} alt="" className='w-[20px] h-[20px]'/>
    <p className='font-semibold text-gray-500'>{player.player_country}</p></div>
    <button className="btn btn-soft ">{player.player_role}</button>
    </div>
    <p className='font-bold text-[15px]'>Rating: {player.rating}</p>
    <div className='flex justify-between items-center w-full'>
      <p className='font-bold text-[15px]'>{player.batting_style}</p>
     <button className='text-gray-400 font-semibold text-center'>{player.bowling_style}</button>
    </div>
    <div className='flex justify-between items-center w-full'>
      <p className='font-bold text-[15px]'>Price: ${player.price} </p>
     <button onClick={()=>{handlechooseplayer(player.price);handlebuy(player)}} className="btn btn-sm font-bold">Choose PLayer</button>
    </div>
  
    
  </div>
</div>
      )
    }
    </div>
    


  
    </div>
  )
}
