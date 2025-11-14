import { useState } from 'react'
import TodoForm from './TodoForm';

const App = () => {
  const [todos, setTodos] = useState(['dishes', 'laundry', 'play video games']);

  const addTodo = (addedTodo) => {
    setTodos([...todos, addedTodo]);
  }

  return (
    <>
      <h1>Todo List</h1>
      <ul>
        {
          todos.map((todo, i) => {
            return <li key={i}>{todo}</li>
          })
        }
      </ul>
      <TodoForm addTodo={addTodo} />
      <YetAnotherChild />
    </>
  )
}
export default App;

const YetAnotherChild = () => {
  return <h2>Yet Another Child</h2>
}
