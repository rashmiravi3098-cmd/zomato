import React,{useState,useRef,useEffect} from 'react'

const Task5 = () => {
    const [count, setCount] = useState(0);

    const previousCount = useRef(null);

    useEffect(() => {
        previousCount.current = count;
    },[count]);

  return (
    <div>
         <h2>Previous State Value</h2>
            <h3>Current value:{count}</h3>
            <h3>Previous Value:{previousCount.current}</h3>
            <button onClick={() => setCount(count + 1)}>Increase</button>
            <button onClick={() => setCount(0)}>Reset</button>
    </div>
  )
}

export default Task5