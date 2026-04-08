'use client';  //Because the errors are seen in the users side

import { useEffect } from "react";

const Error = ({error, reset} : {error: Error & {digest?:string}, reset: ()=> void}) => {

    useEffect(() => {
      console.log(error);
      
    }, [error])
    
  return (
    <div>
        something went wrong

        <button onClick={()=> reset()}>
            Try Again
        </button>
    </div>
  )
}

export default Error