import React,{useState} from 'react'

const Student = () => {
    const [student,setStudent] = useState({name:"",email:"",department:""});

    const [students,setStudents] = useState([]);
    const [editIndex,setEditIndex] = useState(null);
    const [search,setSearch] = useState("");

    const handleChange = (e) => {
    setStudent({...student,[e.target.name]:e.target.value})
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (editIndex !== null) {
        const updatedStudents = [...students];
        updatedStudents[editIndex] = student;
        setStudents(updatedStudents)
        setEditIndex(null)
    } else {
        setStudents([...students,{...student,id:Date.now()}])
    }

    setStudent({name:"",email:"",department:""})
 }

 const handleEdit = (index) => {
    setStudent(students[index]);
    setEditIndex(index);
 }

 const handleDelete = (id) => {
    setStudents(
        students.filter((item) => item.id !== id)
    )
}

 const filteredStudents = students.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
 )

  return (
    <div>
         <h2>Student Management System</h2>
         <form onSubmit={handleSubmit}>
            <input type="text" name="name" placeholder="Student Name"
                value={student.name} onChange={handleChange} required/>

            <input type="email" name="email" placeholder="Email"
                value={student.email} onChange={handleChange} required/>

            <input type="text" name="department" placeholder="Department"
                value={student.department} onChange={handleChange} required/>

            <button type="submit">
                {editIndex !== null ? "Update" : "Add Student"}
            </button>
        </form>

        <input type="text" placeholder="Search by name" value={search}
            onChange={(e) => setSearch(e.target.value)}/>

        <h3>Student Records</h3>

        <table border="1"
               cellPadding="10">
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Department</th>
                    <th>Actions</th>
                </tr>
            </thead>

            <tbody>
                {filteredStudents.map((item, index) => (
                    <tr key={item.id}>
                        <td>{item.name}</td>
                        <td>{item.email}</td>
                        <td>{item.department}</td>
                        <td>
                            <button onClick={() => handleEdit(
                                students.findIndex(s => s.id === item.id)
                            )}>
                                Edit
                            </button>

                            <button onClick={() => handleDelete(item.id)}>
                                Delete
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
  )
}

export default Student