import React,{useRef} from 'react'

const Task = () => {
    const inputRef = useRef(null);

    const handleClick = () => {
        alert(inputRef.current.value);
    };

  return (
    <div>
        <h2>Get Input Value</h2>
         <input type="text" ref={inputRef} placeholder="Enter your name"/>
         <button onClick={handleClick}>Get Value</button>
    </div>
  )
}

export default Task