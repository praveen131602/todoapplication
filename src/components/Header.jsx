import {Link} from "react-router-dom"

function Header(){

return(

<div>

<h1>Todo App</h1>

<div className="links">

<Link to="/">Home</Link>

<Link to="/completed">
Completed
</Link>

</div>

</div>

)

}

export default Header