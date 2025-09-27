import { useState } from "react";
import {v4 as uuidv4} from 'uuid';
export default function CreateTodo(){
    let[todos,setTodos]=useState([{task:"Sample Task",id : uuidv4(),isDone : false}])
    let[newTodo,setNewTodo]=useState("")


    let addNewTask = () => {
        setTodos((prevtodos) => {
        return[...prevtodos,{task :newTodo, id :uuidv4(),isDone:false}]
        });
        setNewTodo("")
    }


    let updateTodoValue = (event) => {
        setNewTodo(event.target.value)
    }
    let deleteTodo = (id) =>{
        setTodos((prevtodo) => prevtodo.filter((todo)=> todo.id != id))
    }

    let upperCaseAll = ()=> {
        setTodos((prevtodos)=>
            prevtodos.map((todo)=>{
                return{
                    ...todo,
                    task:todo.task.toUpperCase()
                }
            })
        )

    }

    let upperCase = (id) => {
        setTodos((prevTodos) =>
            prevTodos.map((todo) => {
                if (todo.id === id) {
                    return {
                        ...todo,
                        task: todo.task.toUpperCase()
                    };
                } else {
                    return todo;
                }
            })
        );
    }
    let markAsDone = (id) =>{
        setTodos((prevTodos)=>
            prevTodos.map((todo)=>{
                if(todo.id==id){
                    return{
                        ...todo,
                        isDone: true,
                    }

                }
                else{
                    return todo
                }

            })
        )
    }
    let markAsDoneAll = ()=> {
        setTodos((prevtodos)=>
            prevtodos.map((todo)=>{
                return{
                    ...todo,
                    isDone:true
                }
            })
        )

    }
    return(
        <div>
            <input placeholder="Add Task" value={newTodo} onChange={updateTodoValue}></input>
            <br/>
            <button onClick={addNewTask}>Add Task</button>
            <hr></hr>
            <h4>Todo List</h4>
            <ul>
                {todos.map((todo)=>(
                <li key={todo.id} >
                    <span style={ todo.isDone? {textDecorationLine:"line-through"}:{}}>{todo.task}</span>
                    &nbsp; &nbsp; &nbsp;
                    <button onClick={() => deleteTodo(todo.id)}>Delete</button>
                    &nbsp; &nbsp; &nbsp;
                    <button onClick={() => upperCase(todo.id)}>Upper</button>
                    <button onClick={() => markAsDone(todo.id)}>Mark as Done</button>
                </li> 
              ))}
            </ul>
            <button onClick={upperCaseAll}>UPPER CASE ALL</button>    
            <button onClick={markAsDoneAll}>ALL work done</button>  

        </div>
    )
}