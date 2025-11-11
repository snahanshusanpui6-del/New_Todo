import { useState } from "react"
import TodoForm from "./components/TodoForm"
import TodoList from "./components/TodoList"
function App() {
  const [todos, setTodos] = useState([])

  function addTodo(text) {
    setTodos([...todos, { id: Date.now(), text, completed: false }])
  }

  return (
    <>
      <h1>Todo List</h1>
      <TodoForm addTodo={addTodo} />
      <TodoList todos={todos} />
    </>
  )
}

export default App