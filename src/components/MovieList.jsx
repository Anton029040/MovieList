import { useState } from "react";
import MovieListItem from "./MovieListItem";

export default function MovieList({movies, deleteMovie}) {
    let movieList = [];

    for (let movie of movies) {
        movieList.push(
            <MovieListItem
                key={movie.id}
                title={movie.title}
                rating={movie.rating}
                deleteMovie={() => deleteMovie(movie.id)}
            ></MovieListItem>
        );
    }

    return(
        <>
            <h2>Inlagda filmer</h2>
            <ul id = "movieList">
                {movieList}
            </ul>
        </>
    );
}