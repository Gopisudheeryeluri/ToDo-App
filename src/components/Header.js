import {useState} from 'react';
import TaskLists from "./TaskLists";


const Header = () => {
    const [input, setInput] = useState('');
    const [todos, setTodos] = useState([]);
    const [editedText, setEditedText] = useState('');
    const [editId, setEditId] = useState(0);
    

    const onChangeInput = (e) => {
        setInput(e.target.value);
    }

    const onClickAddBtn = (e) => {
        e.preventDefault();
        if(editedText !== ''){
            const editedTask = todos.find(todo => todo.id === editId);
            const updatedToDos = todos.map((todo)=>{
                if(todo.id === editedTask.id) {
                    return {id : editedTask.id, input};
                }
                return todo;
            })
            setEditedText(''); // Clear the edited text after updating
            setTodos([ ...updatedToDos ]);
        }
        else if(input !== ''){
            setTodos([ ...todos, {id:`${input}-${Date.now()}`, input} ]);
        }
        setInput(''); // Clear the input field after updating
        setEditId(0);
    }

    const onEditTask = (task) => {
        setInput(task.input);
        setEditedText(task.input); 
        setEditId(task.id); // Set the index of the task being edited
    }

    const onDeleteTask = (task) => {
        const updatedToDos = todos.filter((todo) => {
            return task.id !== todo.id;
        })
        setTodos(updatedToDos);
    }

    return (
        <div className="page">
            <div>
                <div className="header-content">
                    <h1>TO DO LIST APP</h1>
                    <div className="header-input">
                        <input className="input" type="text" value={input}  onChange={ onChangeInput }/>
                        <button className="add-btn" onClick={onClickAddBtn}>{editId? "Edit" : "ADD"}</button>
                    </div>
                </div>
            </div>
            {todos.map((todo,index)=>{
                return (
                    <div key = {todo.id} className="tasks">
                        <TaskLists 
                            task = {todo}
                            index = {index}
                            onEditTask = {onEditTask} //callback function
                            onDeleteTask = {onDeleteTask} //callback function
                        /> 
                    </div>
                    )
                     
                }
            )}
        </div>
    )
}

export default Header;