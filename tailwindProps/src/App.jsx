import { useState } from 'react'
import './App.css'
import Card from './components/Card'

function App() {
  let onj = {
    user: 'Oma',
    age: 21
  };

  return (
    <>
      <h1 className=" text-3xl text-black text-center bg-green-500 p-4 rounded-xl m-10">
        Hello world!
      </h1>
      <div className=' flex justify-center gap-15 '>
        <Card username={onj.user} btnText='Visit Me' />
        <Card username='Ravikisan' info={onj.age} />
        <Card username={onj.user} btnText='Visit Me' />
      </div>
    </>
  )
}

export default App
