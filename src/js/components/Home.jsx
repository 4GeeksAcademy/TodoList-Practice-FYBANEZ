import React from "react";
import Todolist from "./Todolist"

//include images into your bundle


//create your first component
const Home = () => {
	return (
		<div className="text-center bg-dark min-vh-100">
            <h1 className="todoList text-white text-center pt-5 pb-4" >ToDoList </h1>
<Todolist />
			
		</div>
	);
};

export default Home;