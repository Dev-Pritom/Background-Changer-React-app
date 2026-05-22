import './App.css'
import { useState } from 'react'
function App() {
  const [color, setcolor] = useState("olive")
  
  return (
    <>
   <div className="w-full h-screen duration-200" style={{backgroundColor:color}}>
    <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
      <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-full">
        <button onClick={()=>setcolor("red")} className='outline-none px-4 py-1 rounded-full shadow-lg text-black bg-red-500 '>Red</button>
        <button onClick={()=>setcolor("green")} className='outline-none px-4 py-1 rounded-full shadow-lg text-black bg-green-500'>Green</button>
        <button onClick={()=>setcolor("blue")} className='outline-none px-4 py-1 rounded-full shadow-lg text-black bg-blue-500'>Blue</button>
      </div>
    </div>
   </div>
    </>
  )
}

export default App
