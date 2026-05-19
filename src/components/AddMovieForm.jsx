import RatingDropdown from "./RatingDropdown";
import Searchbar from "./Searchbar"
import Form from 'react-bootstrap/Form';
import { useState } from "react";

export default function AddMovieForm({addMovie}) {
    const [title, setTitle] = useState("");
    const [rating, setRating] = useState(0);

    function submit() {
        if (title == "") {
            alert("Ingen titel angavs");
            return;
        } 

        if (rating == 0) {
            alert("Ingen rating angavs");
            return;
        } 

        addMovie(title, rating);

        setTitle("");
        setRating(0);
    }

    return (
        <fieldset>
            <h2>Lägg till en film</h2>

            <hr></hr>

            <Searchbar
                value={title}
                setValue={setTitle}
                placeholder={"Titel på film..."}
                title={"Titel:"}
            ></Searchbar>

            <RatingDropdown
                rating={rating}
                setRating={setRating}
            ></RatingDropdown>
            <input 
                type="submit" 
                className="btn btn-success mt-3" 
                value="Spara film"
                onClick={submit}
                ></input>
        </fieldset>
    )
}