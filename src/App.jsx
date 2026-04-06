import { useState } from 'react'
import './App.css'
import Gallery from './Gallery'

function App() {
  const [todos, setTodos] = useState([])
  const [input, setInput] = useState('')

  const addTodo = (e) => {
    e.preventDefault()
    if (input.trim() === '') return
    
    const newTodo = {
      id: Date.now(),
      text: input,
      completed: false 
    }
    
    setTodos([...todos, newTodo])
    setInput('')
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  return (
    <div className="App">
      <Gallery />
      <h1>📝 My Todo List</h1>
      
      <form onSubmit={addTodo}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a new task..."
        />
        <button type="submit">Add</button>
      </form>

      <ul>
        {todos.length === 0 ? (
          <p style={{ color: '#888' }}>No tasks yet! Add one above 👆</p>
        ) : (
          todos.map(todo => (
            <li 
              key={todo.id} 
              style={{ 
                textDecoration: todo.completed ? 'line-through' : 'none',
                color: todo.completed ? '#888' : '#000',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}
            >
              <span 
                onClick={() => toggleTodo(todo.id)}
                style={{ cursor: 'pointer', flex: 1 }}
              >
                {todo.text}
              </span>
              <button 
                onClick={() => deleteTodo(todo.id)}
                style={{ 
                  background: '#ff4444',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  padding: '4px 8px',
                  cursor: 'pointer'
                }}
              >
                ✕
              </button>
            </li>
          ))
        )}
      </ul>

      {todos.length > 0 && (
        <p>
          {todos.filter(t => !t.completed).length} of {todos.length} tasks remaining
        </p>
      )}
    </div>
  )
}

export default App