import React, { useContext } from 'react'
import CounterButton from './CounterButton';

const Home = () => {
    const counter = useContext(CountProvider);
    console.log(counter.count);

    return (
        <div>
            <h1>Count </h1>

            <CounterButton />
        </div>
    )
}

export default Home