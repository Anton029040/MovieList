export default function MovieListItem({title, rating, deleteMovie}) {
    return(
        <li> {title}
            <DeleteButton deleteMovie={deleteMovie}></DeleteButton>
            <StarImage rating={rating}></StarImage>
        </li>
    );
}

function StarImage({rating}) {
    let stars = [];

    for (let i = 0; i < rating; i++) {
        stars.push(
            <img 
                key={i}
                src="src\assets\star.png"
                alt="Image of star"
            />
        )
    }
    
    return (
        <>
            {stars}
        </>
    );
}

function DeleteButton({deleteMovie}) {
    return (
        <img 
            src="src\assets\delete.png" 
            alt="Delete movie image" 
            className="delete-movie-icon"
            onClick={() => deleteMovie()} 
        />
    );
}