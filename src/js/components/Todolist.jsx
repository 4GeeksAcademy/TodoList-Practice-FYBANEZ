import { Trash2 } from "lucide-react";
import { useState } from "react";

const Todolist = () => {
    const [todolist, setTodolist] = useState([])
    const [inputTodo, setInputTodo] = useState("")


    function handleAddTask(event) {
        event.preventDefault()
        setTodolist([...todolist, inputTodo])
        setInputTodo("")
     }

    function removeTodo(index){
        console.log(index)
        const newList = todolist.filter ((_, i) => i !== index)
        setTodolist (newList)

    }
    return (
        <div className="container bg-white w-75 mx-auto p-4">
            <form onSubmit={handleAddTask}>
                <input value={inputTodo} onChange={(event) => { return setInputTodo(event.target.value) }} type="text" className="form-control" placeholder="Add task" />
            </form>

            <ul className="list-group text-start">
                {todolist.map((todo, index) => {
                    return (
                        <li key={index} className="list-group-item d-flex justify-content-between p-3 align-items-center">
                            <p className="m-0"> {todo} </p>
                            <Trash2 onClick={() => removeTodo(index)}  />
                            </li>
                    )
                })}
            </ul>
           
        </div>

    )
}


export default Todolist;