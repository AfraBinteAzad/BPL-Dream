import React, { use } from 'react'

export default function AvailablePlayers({playerspromise}) {
  const players=use(playerspromise)

  console.log(players)

  return (
    <div className='max-w-[1200px] mx-auto bg-base-100'>
   
    </div>
  )
}
