import React,{useRef} from 'react'

const Task2 = () => {
     const countRef = useRef(0);

    const handleClick = () => {
        countRef.current = countRef.current + 1;

        console.log("Button clicked:",countRef.current);
    };
  return (
    <div>
         <h2>Button Click Counter</h2>
            <button onClick={handleClick}>Click Me</button>
    </div>
  )
}

export default Task2