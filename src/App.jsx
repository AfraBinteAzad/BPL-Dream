import './App.css'
import navimg from "./assets/logo.png"
import dollar from "./assets/dollar.png"
import bgimage from "./assets/bg-shadow.png"
import banner from "./assets/banner-main.png"
function App() {
  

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
    <span>600000000</span>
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
 <button
  className="p-2 mb-7 mt-2
             rounded-[20px] 
             bg-[#E7FE29]    
             text-black 
             text-[10px]
             font-semibold
             hover:scale-105"
>
  Claim Free Credit
</button>

</div>
    </>
  )
}

export default App
