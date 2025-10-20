import React from 'react'
import { useState, useEffect} from 'react'
import {useNavigate} from 'react-router-dom'

const style ={
    color: 'red',
    textAlign: 'center',
    fontSize: '50px',
    fontFamily: 'san-serif',
    marginTop: '250px',
}



    function Redirect (){
   const [count, setCount] = useState(10);
   let sid;
   let navigate = useNavigate();
   function countdown() {
    setCount((count) => {
        if(count == 0) return navigate("/");
            else return count -1;
    })
   }

   useEffect(function() {
    sid = setInterval(countdown, 1000);
    return () => {
        clearInterval(sid)
    }
   },[]);


  return(
    
    <div>
        <h3 style={style}>Page redirect in {count}</h3>
    </div>
  )
}

export default Redirect