import React, { useContext } from 'react'
import { CountContext } from '../context/MyCounter'

const CounterButton = () => {
    const counterState = useContext(CountContext)

    return (
        <div>
            <button className='btn' onClick={() => counterState.setCount(counterState.count - 1)}>-</button>
            <button className='btn' onClick={() => counterState.setCount(counterState.count + 1)}>+</button>
        </div>
    )
}

export default CounterButton