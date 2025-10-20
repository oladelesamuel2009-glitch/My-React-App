import React from 'react'
import "../Component/Notfound.css"
import { Link } from 'react-router-dom'
const Notfound = () => {
  return (
    <>
    <div className="container">
        <h1>404</h1>
        <h3>Page not found</h3>
        <Link to='/redirect'>Redirect</Link>
    </div>
    </>
  )
}

export default Notfound 