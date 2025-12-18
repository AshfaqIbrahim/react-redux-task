import React from 'react'
import { useSelector } from 'react-redux'

function TodoContainer(props) {
    const [todo, setTodo] = useState("")

  return (
    <div>
        <h2>Todo List</h2>
        <input
        type="text"
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
      />

      <button onClick={()=> props.AddTodo}>Add Todo</button>
    </div>
  )
}

const todoo = useSelector((state => state.todo.initialTodo))

export default TodoContainer