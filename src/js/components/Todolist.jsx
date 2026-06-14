import { Trash2 } from "lucide-react";
import { useEffect } from "react";
import { useState } from "react";

const BASE_URL = "https://playground.4geeks.com/todo";
const USERNAME = "Francis_Ybanez";

const Todolist = () => {
    const [todolist, setTodolist] = useState([])
    const [inputTodo, setInputTodo] = useState("")
    const [hoveredId, setHoveredId] = useState(null);


    async function getTodoList() {
        const response = await fetch(`${BASE_URL}/users/${USERNAME}`)
        console.log(response)
        if (!response.ok) {
            await createUser()
            return;
        }

        const data = await response.json()
        setTodolist(data.todos);
    }

    async function createUser() {
        const response = await fetch(`${BASE_URL}/users/${USERNAME}`, {
            method: "POST"
        })
    }

    async function handleAddTask(event) {
        event.preventDefault()
        if (inputTodo.trim() === "") return;

        const response = await fetch(`${BASE_URL}/todos/${USERNAME}`, {
            method: "POST",
            body: JSON.stringify({
                "label": inputTodo,
                "is_done": false
            }),

            headers: {
                "Content-Type": "application/json"
            }
        })
        if (response.ok) {
            getTodoList()
            setInputTodo("")
        }
    }

    async function handleDeleteTask(id) {
        const response = await fetch(`${BASE_URL}/todos/${id}`, {
            method: "DELETE",
        });
        if (response.ok) {
            getTodoList()
        }
    }
    async function handleClearAll() {
        console.log(Promise)
        await Promise.all(
            todolist.map((todo) => fetch(`${BASE_URL}/todos/${todo.id}`, {
                method: "DELETE"
            })

            )
        );

        setTodolist([]);
    }

    useEffect(() => {
        getTodoList();
    }, []);

    //RENDER

    return (
        <div className="container bg-light w-75 mx-auto p-4 rounded-3 pb-5">
            <form onSubmit={handleAddTask}>
                <input value={inputTodo} onChange={(event) => { return setInputTodo(event.target.value) }}
                    type="text" className="form-control mb-3" placeholder="Add task" />
            </form>

            <ul className="list-group text-start">
                {todolist.length === 0 && (
                    <li className="list-group-item text-muted text-center">
                        No tasks
                    </li>
                )}
                {todolist.map((todo) => {
                    return (
                        <li
                            key={todo.id} className="list-group-item d-flex justify-content-between p-3 align-items-center"
                            onMouseEnter={() => setHoveredId(todo.id)}
                            onMouseLeave={() => setHoveredId(null)}
                        >
                            <p className="m-0"> {todo.label} </p>
                            {hoveredId === todo.id && (
                                <Trash2 color="red" style={{ cursor: "pointer" }}
                                    onClick={() => handleDeleteTask(todo.id)}
                                />
                            )}
                        </li>
                    )
                })}
            </ul>
            {todolist.length > 0 && (
                <button
                    className="btn btn-outline-danger mt-3"
                    onClick={handleClearAll}
                >
                    Clean all tasks
                </button>
            )}

        </div>

    )
}


export default Todolist;