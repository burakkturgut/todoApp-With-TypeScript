import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import TodoList from './components/TodoList'
import TodoCreate from './components/TodoCreate'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <TodoCreate />
      <TodoList />
    </div>
  )
}

export default App
