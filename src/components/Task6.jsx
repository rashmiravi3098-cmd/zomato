import React,{useRef} from 'react'

const Task6 = () => {
    const inputRef = useRef(null);

    const handleSelect = () => {
        inputRef.current.select();
    }
  return (
    <div>
         <h2>Text Selection</h2>
            <input type="text" ref={inputRef} defaultValue="Welcome to React"/>
            <button onClick={handleSelect}>Select All Text</button>
    </div>
  )
}

export default Task6