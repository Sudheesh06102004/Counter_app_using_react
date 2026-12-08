import React from 'react'
import {useState} from 'react'
import Header from './Header';

const App = () => {
    const [count,setCount]= useState(0);
  return (
    <>
        <Header/>
        <div className='app'>
            
            <h1>Counter App</h1>
            <h2>Count: {count}</h2>
            <div className='buttons'>
                <button onClick={()=>setCount(count+1)}>+</button>
                <button onClick={()=>setCount(count-1)}>-</button>
                <button onClick={()=>setCount(0)}>Reset</button>
            </div>
        </div>
    </>
  ) 
}

export default App