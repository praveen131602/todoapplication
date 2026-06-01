import { useState } from 'react'

function TodoItem({ task, deleteTask, editTask, toggleTask }) {
  const [editing, setEditing] = useState(false)
  const [newText, setNewText] = useState(task.text)

  function handleSave() {
    editTask(task.id, newText)
    setEditing(false)
  }

  return (
    <div className="task">
      {editing ? (
        <>
          <input value={newText} onChange={(e) => setNewText(e.target.value)} />
          <button onClick={handleSave}>Save</button>
        </>
      ) : (
        <>
          <span style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>{task.text}</span>

          <div className="actions">
            <button onClick={() => setEditing(true)}>Edit</button>
            <button onClick={() => deleteTask(task.id)}>Delete</button>
            <button onClick={() => toggleTask(task.id, false)} disabled={task.completed === false}>
              Active
            </button>
            <button onClick={() => toggleTask(task.id, true)} disabled={task.completed === true}>
              Inactive
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default TodoItem