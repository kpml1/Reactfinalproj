import React from 'react'
import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header className='container-fluid' style={{background:"skyblue"}}>
      <div className='container d-flex'>
        <div className='logo col-auto'>
          <h3>Movie Appliction</h3>
        </div>
        
        <nav className='col-auto'>
      
          <ul className='list-inline d-flex h-100 align-items-center ms-3'>
            <li><Link to="/" >Home</Link></li>
            <li><Link to="/about" >About</Link></li>
            <li><Link to="/movies" >Movies</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
