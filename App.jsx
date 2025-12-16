import React from 'react'
import { Link } from 'react-router-dom'

const App = () => {
  return (
    <div>
      <Link to='/home'><h1>home</h1></Link>
      <Link to='/regular'><h1>regular</h1></Link>
      <Link to={"/queryfetch"}><h1>query fetch</h1></Link>    
      <Link to={"/queryfetch/:postId"}><h1>query fetch by id</h1></Link>    
      <Link to={"/one"}><h1>on click fetch</h1></Link>   
       <Link to={"page"}><h1>pagination</h1></Link>
       <Link to={"/infinte"}>infinatescroll</Link>
       <Link to={"/usequery"}><h1>useequary</h1></Link>
       <Link to={"/crud"}>CRUD</Link>
    </div>
  )
}

export default App