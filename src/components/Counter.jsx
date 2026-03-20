import React, { useCallback, useState } from 'react'
import ChildButton from './ChildButton';

function Counter() {
    const [count, setCount] = useState(0);

    const handleClick = useCallback(() => {
        console.log("Button clicked");
        setCount((prev) => prev + 1);
    }, []);

    console.log("Counter rendered");

  return (
    <div style={{border: "1px solid red", padding: "10px", margin: "10px"}}>
        <h2>Counter:{count}</h2>
        <ChildButton onClick={handleClick} label="Increment" />
    </div>
  )
}

export default Counter