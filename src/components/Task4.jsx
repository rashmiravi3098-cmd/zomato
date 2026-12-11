import React,{useRef} from 'react'

const Task4 = () => {
    const inputRef = useRef(null)

    const disableInput = () => {
        inputRef.current.disabled = true;
    }

    const enableInput = () => {
        inputRef.current.disabled = false;
    }

  return (
    <div>
         <h2>Disable and Enable Input</h2>

            <input type="text" ref={inputRef} placeholder="Enter your name"/>

            <button onClick={disableInput}>Disable</button>

            <button onClick={enableInput}>Enable</button>
    </div>
  )
}

export default Task4