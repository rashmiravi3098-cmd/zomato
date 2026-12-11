import React,{useState} from 'react'

const ToDolist = () => {
    const [task,setTask] = useState("");
    const [tasks,setTasks] = useState([]);
    const [editId,setEditId] = useState(null);

    const handleChange = (e) => {
        setTask(e.target.value)
    }

    const handleSubmit = (e) => {
        e.preventDefault();

        if (task.trim() === "") {
            alert("Please enter a task");
            return;
        }

        if (editId !== null) {

            setTasks(tasks.map((item) =>
                    item.id === editId
                        ? {...item,name:task}:item
                )
            )

            setEditId(null);

        } else {

            const newTask = {
                id:Date.now(),
                name:task,
                completed:false
            }

            setTasks([...tasks,newTask]);
        }

        setTask("")
    }

    const handleEdit = (id) => {

        const selectedTask = tasks.find(
            (item) => item.id === id
        )

        setTask(selectedTask.name);
        setEditId(id);
    }

    const handleDelete = (id) => {

        setTasks(
            tasks.filter((item) => item.id !== id)
        )

        if (editId === id) {
            setEditId(null);
            setTask("");
        }
    }

    const handleComplete = (id) => {

        setTasks(
            tasks.map((item) => item.id === id
                    ? { ...item, completed: !item.completed }:item
            )
        )
    }

    const completedCount = tasks.filter(
        (item) => item.completed
    ).length;

    const pendingCount = tasks.filter(
        (item) => !item.completed
    ).length;

  return (
    <div style={{padding:"20px"}}>

            <h2>To-Do List Application</h2>

            <form onSubmit={handleSubmit}>

                <input type="text" placeholder="Enter your task" value={task}
                    onChange={handleChange}/>

                <button type="submit">
                    {editId !== null ? "Update Task":"Add Task"}
                </button>

            </form>

            <hr/>

            <h3>Total Tasks:{tasks.length}</h3>

            <h3>Completed Tasks:{completedCount}</h3>

            <h3>Pending Tasks:{pendingCount}</h3>

            <hr/>

            <h3>My Tasks</h3>

            {tasks.length > 0 ? (

                <ul>

                    {tasks.map((item) => (

                        <li key={item.id}>

                            <span style={{textDecoration: item.completed
                                        ?"line-through"
                                        :"none",
                                    color: item.completed
                                        ?"green"
                                        :"black"
                                }}>
                                {item.name}
                            </span>

                            {" "}

                            <button onClick={() => handleComplete(item.id)}
                            >
                                {item.completed
                                    ?"Undo"
                                    :"Complete"}
                            </button>

                            {" "}

                            <button onClick={() => handleEdit(item.id)}>
                                Edit
                            </button>

                            {" "}

                            <button onClick={() => handleDelete(item.id)}>
                                Delete
                            </button>

                        </li>

                    ))}

                </ul>

            ) : (

                <p>No tasks available. Add your first task!</p>

            )}
    </div>
  )
}

export default ToDolist