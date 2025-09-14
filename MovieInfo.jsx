import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom';

export default function MovieInfo() {
  const [item, setItem] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const params = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    doApi();
  }, []);

  const doApi = async () => {
    const url = `https://www.omdbapi.com/?i=${params.id}&apikey=5a292f28`;
    try {
      setLoading(true);
      const resp = await axios.get(url);
      if (resp.data.Response === 'True') {
        setItem(resp.data);
        setError(null);
      } else {
        setError("Movie not found");
      }
      setLoading(false);
    } catch (err) {
      setError("Error fetching data");
      setLoading(false);
    }
  };

  return (
    <div className='container text-center col-lg-6'>
      {loading && <h2 className='text-danger'>Loading...</h2>}
      {error && <h2 className='text-danger'>{error}</h2>}

      {!loading && !error && (
        <>
          <h2>{item.Title}</h2>
          <p>{item.Plot}</p>
       <img 
  src={item.Poster !== "N/A" ? item.Poster : "https://via.placeholder.com/300x450?text=No+Image"} 
  className='w-50' 
  alt={item.Title} 
/>
          <div>IMDB Rating: {item.imdbRating}</div>
          <div>Runtime: {item.Runtime}</div>
          <div>Released: {item.Released}</div>
          <div>Actors: {item.Actors}</div>
          <button onClick={() => navigate(-1)} className='btn btn-danger mt-3'>Back</button>
        </>
      )}
    </div>
  )
}
