import { useState, useContext } from 'react'
import './App.css'
import { CountContext } from './context/MyCounter'
import CounterButton from './components/CounterButton';

function App() {
  const counterState = useContext(CountContext);

  console.log(counterState);

  return (
    <>
      <h1>Welcome {counterState.name}</h1>

      <h3>{counterState.count}</h3>
      <CounterButton />
    </>
  )
}

export default App
