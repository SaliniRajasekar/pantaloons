import React, { useState,useEffect } from 'react'

const Useeffect = () => {
  const[count,setCount]=useState(0)
  useEffect(()=>{
    console.log(count);
    
  })
    return (
      <div>
        <h1>{count}</h1>
        <button onClick={()=>setCount(count+1)}>Click</button>
        {/* <button>click</button>
        <input type='text'></input> */}
      </div>
    )
  }
  

export default Useeffect;
