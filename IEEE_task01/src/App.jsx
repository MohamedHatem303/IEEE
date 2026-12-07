import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const increment = () => {
    setCount(count + 1)
  }

  const decrement = () => {
    setCount(count - 1)
  }

  const reset = () => {
    setCount(0)
  }

  return (
    <>
    <div className="flex flex-col items-center justify-center h-screen bg-gray-700">
      <div className='bg-white p-10 rounded-2xl shadow-lg flex flex-col items-center gap-6 w-[50%]'>
      <h1 className='text-3xl font-bold text-gray-800'>count</h1>
      <h2 className='text-5xl font-bold text-blue-600'>{count}</h2>
      <div className='flex gap-3'>
      <button className="w-30 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg" onClick={increment}>+</button>
      <button className="w-30 bg-gray-500 hover:bg-gray-600 text-white px-5 py-2 rounded-lg" onClick={reset}>Reset</button>
      <button className="w-30 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg" onClick={decrement}>-</button>
      </div>
    </div>
    </div>
    </>
  )
}

export default App
