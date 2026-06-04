import React from 'react'
import { useState } from 'react'
import { addTodo } from '../Redux/todoSlice'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios'

const Todo = () => {

    const [inputtodo, setInputtodo] = useState("")
    // const
    // const [todo,setTodos]=React.useState([])
    const dispatch = useDispatch()

    const todos = useSelector((state) => state.todo.todos)
    console.log(todos)
    console.table(todos)
    // console.warn(todos)
    // console.log(todos)
    //  console.count(todos)
    //  console.time(todos)
    //  console.timeEnd(todos)
    // console.info(todos)


    const handleAdd = async () => {
        const newTodo ={
            text:inputtodo
        }
        const response =await axios.post("http://localhost:5000/todos",
            newTodo
        )
        console.log(response.data)
        dispatch(addTodo(inputtodo))
        setInputtodo("")
    }

    return (
        <div>

            <h1>
                Enter Todo
            </h1>
            <input type="text" placeholder='Enter you todo'
                value={inputtodo}
                onChange={(e) => setInputtodo(e.target.value)}
            />

            <button onClick={handleAdd}>
                Add Todo
            </button>

            {
                todos.map((todo, index) => (
                    <h3
                        key={index} >
                        {todo}
                    </h3>
                ))
            }

        </div>
    )
}

export default Todo