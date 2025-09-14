import React from 'react'
import { Link } from 'react-router-dom'

export default function MovieItem({item}) {
  return (
    <div className='col-lg-6 border p-2'>
   <img 
  src={item.Poster !== "N/A" ? item.Poster : "https://via.placeholder.com/150x225?text=No+Image"} 
  className='w-25 float-start me-2' 
  alt={item.Title} 
/>
      <h4>{item.Title}</h4>
      <div>-- Year: {item.Year}</div>
      <Link to={`/movies/${item.imdbID}`} className='btn btn-dark mt-2'>
        More info
      </Link>
    </div>
  )
}
