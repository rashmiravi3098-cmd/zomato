import React,{useReducer,useState} from 'react'

const initialState = 0;
const Counterapp = (state,action) => {
    switch (action.type) {

        case "INCREMENT":
            return state+action.input

        case "DECREMENT":
            return state-action.input

        case "RESET":
            return 0

        case "INCREMENT_BY-5":
            return state+5

        default:
            return state
    }
}

const CounterReducerApp = () => {

    const [count,dispatch] = useReducer(Counterapp,initialState)
     const [num,setNum] = useState(1)

  return (
    <div>
         <h2>Counter Application</h2>

            <h3>Count:{count}</h3>

            <input type='text' onChange={(e) => setNum(e.target.value)}></input>

            <button onClick={() => dispatch({type:"INCREMENT",input:num})}>
                Increment
            </button>

            <button onClick={() => dispatch({type:"DECREMENT",input:2})}>
                Decrement
            </button>

            <button onClick={() => dispatch({type:"RESET"})}>
                Reset
            </button>

            <button onClick={() => dispatch({type:"INCREMENT_BY-5"})}>
                Increment by 5
            </button>
    </div>
  )
}

export default CounterReducerApp