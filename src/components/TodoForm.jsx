import {useState} from 'react'

function TodoForm({addTask}){

const[input,setInput]=useState('')

const handleSubmit=(e)=>{
 e.preventDefault()
 addTask(input)
 setInput('')
}

return(
<form onSubmit={handleSubmit}>
<input
value={input}
onChange={(e)=>setInput(e.target.value)}
placeholder='enter task'
/>
<button>Add</button>
</form>
)
}

export default TodoForm