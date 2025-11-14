
import { useState } from 'react'


const TodoForm = (props) => {
    const [todoInTheInput, setTodoInTheInput] = useState('');


    const handleChange = e => {
        console.log(e.target.value)
        setTodoInTheInput(e.target.value)
    }
    const handleSubmit = e => {
        e.preventDefault(); //DO NOT REFRESH THE PAGE
        props.addTodo(todoInTheInput); //Add the todo list (using props.addTodo) using the value of state in this component
        setTodoInTheInput(''); //clear out the value of the state
    }

    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor='todo'>Todo</label>
            <input
                name={'todo'}
                value={todoInTheInput}
                onChange={handleChange}
            />
            <button type={'submit'}> Add</button>
        </form>
    )
}

export default TodoForm; 