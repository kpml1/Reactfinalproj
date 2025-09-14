import React, { useState } from 'react';
import axios from 'axios';
import MovieItem from '../components/MovieItem';

export default function Movies() {
  const [list, setList] = useState([]);
  const [query, setQuery] = useState('');
  const [error, setError] = useState('');

  const doApi = async () => {
    if (!query.trim()) {
      setError("Please enter a movie name");
      setList([]);
      return;
    }

    const url = `https://www.omdbapi.com/?s=${encodeURIComponent(query)}&apikey=5a292f28`;
    try {
      const resp = await axios.get(url);
      if (resp.data.Response === "True") {
        setList(resp.data.Search);
        setError('');
      } else {
        setList([]);
        setError(resp.data.Error);
      }
    } catch (err) {
      setError("Error fetching data");
      setList([]);
    }
  };

  const onSearch = (e) => {
    e.preventDefault(); 
    doApi();
  };

  return (
    <div className="container">
      <h2>Movies List</h2>

      <form onSubmit={onSearch} className="mb-3">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search movies..."
          className="form-control"
        />
        <button type="submit" className="btn btn-primary mt-2">Search</button>
      </form>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="row">
        {list.map((item) => (
          <MovieItem key={item.imdbID} item={item} />
        ))}
      </div>
    </div>
  );
}
