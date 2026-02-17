import React, { useCallback, useState } from 'react'

function CallPar() {
    const [count,SetCount] =useState(0);
    function handlecheck(p) {
        SetCount((e) => e +1)
    }

    const callfn = useCallback(()=>{SetCount((e) => e+ 1)},[])
  return (
    
    <div>
    
    <p>count:{count}</p>
        <CallChild   callme={handlecheck}/>

    </div>
 
  

  )
}

export default CallPar