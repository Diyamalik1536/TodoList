import {useState} from "react";
export default function TodoList(){
    let [todos,setTodos] = useState([]);
    let [newTodo,setNewTodo] = useState("");
    
    let addNewTask = () => {
        if (newTodo.trim() === "") return;

        setTodos([...todos,{text:newTodo, done:false} ]);
        setNewTodo("");
    };
    let toggleTodo = (indexToToggle) =>{
        let updatedTodos = todos.map((todos,index) =>{
            if(index == indexToToggle){
                return {...todos, done:!todos.done};
            }
            return todos;
        });
        setTodos(updatedTodos);
    };

    let UpdateTodoValue = (event) => {
        setNewTodo(event.target.value);
    };
    
    let deleteTodo = (indexToDelete) =>{
        let UpdatedTodos = todos.filter((_,index) =>index !== indexToDelete);
        setTodos(UpdatedTodos);
    };

    
    return(
        <div className = "body">
            <div className = "todo">
                <h3>What's the Plan for Today?</h3>
            <div ><input 
            placeholder = "Add a todo" 
            value = {newTodo} 
            onChange = {UpdateTodoValue}/>
            <button className = "Add" onClick={addNewTask}>+</button>
            </div>
            <ul>
                    {todos.map((todo, index) => (
                        <li key={index}> <label className="custom-checkbox">
                        <input
                            type="checkbox"
                            checked={todo.done}
                            onChange={() => toggleTodo(index)}
                        />
                        <span className="checkmark"></span>
                        </label>
                        <span className = {todo.done ? "completed" : ""}>
                        {todo.text}</span>
                        <button 
                        className = "Delete" 
                        onClick={() => deleteTodo(index)}>❌</button></li>
                    ))}
            </ul>
            
        </div>
        </div>
        
    );
}