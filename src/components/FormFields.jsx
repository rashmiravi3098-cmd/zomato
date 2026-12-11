import React,{useReducer} from 'react'

    const initialState = {users:[{ id:1,name:"",age:"" }]
}

const formReducer = (state, action) => {

    switch (action.type) {

        case "ADD_FIELD":
            return {
                ...state,
                users: [
                    ...state.users,
                    {
                        id:Date.now(),
                        name:"",
                        age:""
                    }
                ]
            }

        case "UPDATE_FIELD":
            return {
                ...state,
                users:state.users.map((item) =>
                    item.id === action.id
                        ? {...item,[action.field]: action.value
                        }
                        :item
                )
            }

        case "REMOVE_FIELD":
            return {...state,
                users: state.users.filter(
                    (item) => item.id !== action.id
                )
            }

        default:
            return state;
    }
}

const FormFields = () => {

    const [state, dispatch] = useReducer(
        formReducer,
        initialState
    )

    const handleChange = (e, id) => {

        dispatch({
            type:"UPDATE_FIELD",id:id,field:e.target.name,value:e.target.value
        })

    }

    const handleAdd = () => {

        dispatch({type:"ADD_FIELD"})

    }

    const handleRemove = (id) => {

        dispatch({type:"REMOVE_FIELD",id:id})

    }

    const handleSubmit = (e) => {

        e.preventDefault();

        console.log(state.users);

        alert("Form Submitted Successfully!");

    }

  return (
    <div style={{padding:"20px"}}>

            <h2>Dynamic Form</h2>

            <form onSubmit={handleSubmit}>

                {state.users.map((item,index) => (

                    <div key={item.id}>

                        <h3>User{index + 1}</h3>

                        <input type="text" name="name" placeholder="Enter Name"
                            value={item.name} onChange={(e) => handleChange(e, item.id)
                            }required/>

                        {" "}

                        <input type="number" name="age" placeholder="Enter Age"
                            value={item.age} onChange={(e) => handleChange(e, item.id)
                            }required/>

                        {" "}

                        <button type="button" onClick={() => handleRemove(item.id)}> Remove
                        </button>

                    </div>

                ))}

                <button type="button" onClick={handleAdd}>Add More+</button>

                {" "}

                <button type="submit">Submit</button>

            </form>

            <hr />

            <h3>Entered User Details</h3>

            {state.users.map((item, index) => (

                <div key={item.id}>

                    <p>User:{index + 1}</p>

                    <p>Name:{item.name}</p>

                    <p>Age:{item.age}</p>

                    <hr />

                </div>

            ))}
         
    </div>
  )
}

export default FormFields