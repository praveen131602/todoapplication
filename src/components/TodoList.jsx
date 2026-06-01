import TodoItem from "./TodoItem"

function TodoList({ tasks, deleteTask, editTask, toggleTask }) {
	return (
		<div>
			{tasks.map((task) => (
				<TodoItem
					key={task.id}
					task={task}
					deleteTask={deleteTask}
					editTask={editTask}
					toggleTask={toggleTask}
				/>
			))}
		</div>
	)
}

export default TodoList