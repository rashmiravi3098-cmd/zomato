import React,{useReducer} from 'react'

    const initialState = {name:"",email:"",password:"",age:""}

const formReducer = (state,action) => {

    switch (action.type) {

        case "UPDATE_FIELD":
            return {...state,[action.field]:action.value}

        case "RESET":
            return initialState;

        default:
            return state;
    }
}

const Inputform = () => {

    const [state,dispatch] = useReducer(formReducer,initialState)

    const handleChange = (e) => {

        dispatch({type:"UPDATE_FIELD",field:e.target.name,value:e.target.value
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault();

        console.log(state);

        alert("Form Submitted Successfully!");
    }


  return (
    <div>
          <h2>Form Input State Management</h2>

            <form onSubmit={handleSubmit}>

                <input type="text" name="name" placeholder="Enter Name" value={state.name}
                    onChange={handleChange} required/>

                <input type="email" name="email" placeholder="Enter Email" value={state.email}
                    onChange={handleChange} required/>

                <input type="password" name="password" placeholder="Enter Password" value={state.password}
                    onChange={handleChange} required/>

                <input type="number" name="age" placeholder="Enter Age" value={state.age}
                    onChange={handleChange} required/>

                <button type="submit">Submit</button>

                <button type="button" onClick={() => dispatch({type:"RESET"})}>Reset</button>

            </form>

            <hr />

            <h3>Form Data</h3>

            <p>Name:{state.name}</p>
            <p>Email:{state.email}</p>
            <p>Password:{state.password ? "Entered":"Not entered"}</p>
            <p>Age:{state.age}</p>
    </div>
  )
}

export default Inputform