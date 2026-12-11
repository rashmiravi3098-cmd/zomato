import { BrowserRouter,Route, Routes } from 'react-router-dom'
import './App.css'
import UseReference from './components/UseReference'
import Task from './components/Task'
import Task2 from './components/Task2'
import Task3 from './components/Task3'
import Task4 from './components/Task4'
import Task5 from './components/Task5'
import Task6 from './components/Task6'
import CounterReducerApp from './components/Counterapp'
import Student from './components/Student'
import Shoppingcart from './components/Shoppingcart'
import ToDolist from './components/ToDolist'
import Inputform from './components/Inputform'
import FormFields from './components/FormFields'
import Googleauth from './components/Googleauth'

function App() {

  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path='/usereference' element={<UseReference />}></Route>
        <Route path='/task' element={<Task />}></Route>
        <Route path='/task2' element={<Task2 />}></Route>
        <Route path='/task3' element={<Task3 />}></Route>
        <Route path='/task4' element={<Task4 />}></Route>
        <Route path='/task5' element={<Task5 />}></Route> 
        <Route path='/task6' element={<Task6 />}></Route>
        <Route path='/counterapp' element={<CounterReducerApp/>}></Route>
        <Route path='/student' element={<Student/>}></Route>
        <Route path='/shoppingcart' element={<Shoppingcart/>}></Route>
        <Route path='/todolist' element={<ToDolist/>}></Route>
        <Route path='/inputform' element={<Inputform/>}></Route>
        <Route path='/formfields' element={<FormFields/>}></Route>
        <Route path='/google' element={<Googleauth/>}></Route>
        
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
