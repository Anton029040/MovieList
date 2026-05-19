export default function RatingDropdown({rating, setRating}) {
    return(
        <>
            <label htmlFor="rating-field">Betyg:</label>
            <select 
                type="text" 
                id="rating-field" 
                className="form-control"
                value={rating}
                onChange={(e) => setRating(e.target.value)}    
            >
                <option value="0">Välj betyg här...</option>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
            </select>
        </>
    );
}