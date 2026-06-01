import { useState, useEffect } from 'react'
import Header from '../components/Header'
import TodoForm from '../components/TodoForm'
import TodoList from '../components/TodoList'

const API_URL = 'http://127.0.0.1:3001/tasks'

function Home() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function loadTasks() {
      try {
        const response = await fetch(API_URL)
        if (!response.ok) throw new Error('Unable to load tasks')
        const data = await response.json()
        setTasks(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadTasks()
  }, [])

  async function addTask(text) {
    if (!text.trim()) return

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text, completed: false }),
      })

      if (!response.ok) throw new Error('Failed to add task')
      const createdTask = await response.json()
      setTasks((prev) => [...prev, createdTask])
    } catch (err) {
      setError(err.message)
    }
  }

  async function deleteTask(id) {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      })

      if (!response.ok) throw new Error('Failed to delete task')
      setTasks((prev) => prev.filter((task) => task.id !== id))
    } catch (err) {
      setError(err.message)
    }
  }

  async function editTask(id, newText) {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: newText }),
      })

      if (!response.ok) throw new Error('Failed to update task')
      const updatedTask = await response.json()
      setTasks((prev) => prev.map((task) => (task.id === id ? updatedTask : task)))
    } catch (err) {
      setError(err.message)
    }
  }

  async function toggleTask(id, newCompleted) {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: newCompleted }),
      })
      if (!response.ok) throw new Error('Failed to update task status')
      const updatedTask = await response.json()
      setTasks((prev) => prev.map((task) => (task.id === id ? updatedTask : task)))
    } catch (err) {
      setError(err.message)
    }
  }

  if (loading) return <div className="container">Loading tasks...</div>
  if (error) return <div className="container">Error: {error}</div>

  return (
    <div className="container">
      <Header />
      <TodoForm addTask={addTask} />
      <TodoList
        tasks={tasks}
        deleteTask={deleteTask}
        editTask={editTask}
        toggleTask={toggleTask}
      />
    </div>
  )
}

export default Home