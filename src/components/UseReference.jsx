import React,{useRef} from 'react'

const UseReference = () => {
     const inputRef = useRef(null);

    const handleClick = () => {
        inputRef.current.focus();
    };

  return (
    <div>
          <h2>Focus Input</h2>

            <input type="text" ref={inputRef} placeholder="Enter your name"/>

            <button onClick={handleClick}> Focus Input </button>
    </div>
  )
}

export default UseReference