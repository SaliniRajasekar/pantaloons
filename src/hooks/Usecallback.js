import React, {useState, useCallback} from 'react'
const Usecallback =()=>{
    const[count,setCount]=useState(0)
    const handleUpdate=useCallback(()=>{
        setCount((item)=>item+1)
    })
    return(
        <div>
            <h1>{count}</h1>
            <button onClick={handleUpdate}>Click</button>
        </div>
    )
}
export default Usecallback;