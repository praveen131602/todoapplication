import {Routes,Route} from 'react-router-dom'
import Home from './pages/Home'
import Completed from './pages/Completed'

function App(){
return(
<Routes>
<Route path='/' element={<Home/>}/>
<Route path='/completed' element={<Completed/>}/>
</Routes>
)
}

export default App