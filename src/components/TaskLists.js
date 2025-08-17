import {useState} from 'react';

const TaskLists =(props) => {
    const [flag, setFlag] = useState(false);
    const {task} = props;
    const onEditTask = () => {
      props.onEditTask(task);
    }
    const doneTask = () => {
        setFlag(true);
    }
    return (
    <div className="task-list">  
        <ul>
            <li>{task.input}</li>
        </ul>
        <div className='btn'>
            {flag ? null : <button className="edit-btn" onClick={onEditTask}>Edit</button>}
            {flag ? <div className='done'> ✅ </div>: <button className="done-btn" onClick={doneTask}>Done</button>}
        </div> 
     </div> 
    )
}

export default TaskLists;