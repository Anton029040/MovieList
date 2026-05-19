import { useState } from 'react'
import './App.css'
import AddMovieForm from './components/AddMovieForm'
import MovieList from './components/MovieList'

function App() {
  const [movies, setMovies] = useState([]);

  function addMovie(title, rating) {
    let newMovie = {
      id: Date.now(),
      title,
      rating
    };

    setMovies(prevMovies => [...prevMovies, newMovie]);
  }

  function deleteMovie(movieId) {
    setMovies(prevMovies =>
      prevMovies.filter(movie => movie.id !== movieId)
    );

  }

  function sortMoviesByAlphabet() {
    let sortedMovies = [...movies];
    
    sortedMovies.sort(function(a,b) {
      return a.title.localeCompare(b.title);
    });

    setMovies(sortedMovies);    
  }

  function sortMoviesByRating() {
    let sortedMovies = [...movies];

    for (let i = 0; i < sortedMovies.length; i++) {
      for (let j = i; j < sortedMovies.length; j++) {
        if (sortedMovies[i].rating < sortedMovies[j].rating) {
          let temp = sortedMovies[i];
          sortedMovies[i] = sortedMovies[j];
          sortedMovies[j] = temp;
        }
      }
    }

    setMovies(sortedMovies);
  }

  return (
    <div className="container">
      <h1>Min filmlista</h1>
      <AddMovieForm addMovie={addMovie}></AddMovieForm>

      <MovieList movies={movies} deleteMovie={deleteMovie}></MovieList>

      <div>
        <button type="button" className="btn btn-primary" onClick={sortMoviesByAlphabet}>Alfabetisk ordning </button>
        <button type="button" className="btn btn-primary" onClick={sortMoviesByRating}>Betygsordning </button>
      </div>
    </div>
  )
}

export default App